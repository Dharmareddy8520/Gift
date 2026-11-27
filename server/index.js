import express from 'express';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import { z } from 'zod';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
async function createStore() {
  if (process.env.DATABASE_URL) {
    const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 5 });
    await pool.query(readFileSync(path.join(root, 'server/migrations/001_postgres.sql'), 'utf8'));
    return {
      get: async id => (await pool.query('SELECT owner_hash, payload, revoked FROM gifts WHERE id = $1', [id])).rows[0],
      create: (id, hash, gift) => pool.query('INSERT INTO gifts (id, owner_hash, payload) VALUES ($1, $2, $3)', [id, hash, gift]),
      update: (id, gift) => pool.query('UPDATE gifts SET payload = $1 WHERE id = $2', [gift, id]),
      remove: async id => { await pool.query('DELETE FROM gift_plays WHERE gift_id = $1', [id]); await pool.query('DELETE FROM gifts WHERE id = $1', [id]); },
      complete: (id, visitor) => pool.query('INSERT INTO gift_plays (gift_id, visitor_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [id, visitor])
    };
  }
  const dataDir = process.env.DATA_DIR || path.join(root, 'data');
  mkdirSync(dataDir, { recursive: true });
  const db = new DatabaseSync(path.join(dataDir, 'melodybuddy.sqlite'));
  db.exec('PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON');
  db.exec(readFileSync(path.join(root, 'server/migrations/001_sqlite.sql'), 'utf8'));
  return {
    get: async id => db.prepare('SELECT owner_hash, payload, revoked FROM gifts WHERE id = ?').get(id),
    create: async (id, hash, gift) => db.prepare('INSERT INTO gifts (id, owner_hash, payload) VALUES (?, ?, ?)').run(id, hash, gift),
    update: async (id, gift) => db.prepare('UPDATE gifts SET payload = ? WHERE id = ?').run(gift, id),
    remove: async id => { db.prepare('DELETE FROM gift_plays WHERE gift_id = ?').run(id); db.prepare('DELETE FROM gifts WHERE id = ?').run(id); },
    complete: async (id, visitor) => db.prepare('INSERT OR IGNORE INTO gift_plays (gift_id, visitor_id) VALUES (?, ?)').run(id, visitor)
  };
}
const note = z.object({ step: z.number().int().min(0).max(63), lane: z.number().int().min(0).max(3), pitch: z.number().int().min(40).max(90) });
const giftSchema = z.object({
  recipient: z.string().trim().min(1).max(60), sender: z.string().trim().min(1).max(60),
  occasion: z.string().trim().min(1).max(40), title: z.string().trim().min(1).max(100),
  greeting: z.string().trim().min(1).max(600), letter: z.string().trim().min(1).max(3000),
  theme: z.enum(['cosmic','forest','city','celebration','garden']),
  bpm: z.number().int().min(60).max(180), notes: z.array(note).min(1).max(256)
});
const digest = value => createHash('sha256').update(value).digest();
const ownerMatches = (row, secret) => typeof secret === 'string' && secret.length === 64 && timingSafeEqual(Buffer.from(row.owner_hash, 'hex'), digest(secret));
const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '80kb' }));
app.use((_req, res, next) => { res.set('X-Content-Type-Options', 'nosniff'); res.set('Referrer-Policy', 'no-referrer'); next(); });
const hits = new Map();
app.use('/api', (req, res, next) => {
  const key = req.ip || 'unknown', now = Date.now(), state = hits.get(key) || { count: 0, reset: now + 60_000 };
  if (now > state.reset) { state.count = 0; state.reset = now + 60_000; }
  state.count++; hits.set(key, state);
  if (state.count > 180) return res.status(429).json({ error: 'Too many requests. Try again shortly.' });
  next();
});
const store = await createStore();
const route = fn => (req, res, next) => Promise.resolve(fn(req, res)).catch(next);
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.post('/api/gifts', route(async (req, res) => {
  const parsed = giftSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Please complete the gift details and add at least one note.' });
  const id = randomBytes(18).toString('base64url');
  const ownerSecret = randomBytes(32).toString('hex');
  await store.create(id, digest(ownerSecret).toString('hex'), JSON.stringify(parsed.data));
  res.status(201).json({ id, ownerSecret });
}));
app.get('/api/gifts/:id', route(async (req, res) => {
  const row = await store.get(req.params.id);
  if (!row || row.revoked) return res.status(404).json({ error: 'This gift link is unavailable.' });
  res.set('Cache-Control', 'no-store').json(typeof row.payload === 'string' ? JSON.parse(row.payload) : row.payload);
}));
app.put('/api/gifts/:id', route(async (req, res) => {
  const row = await store.get(req.params.id);
  if (!row || row.revoked) return res.status(404).json({ error: 'Gift unavailable.' });
  if (!ownerMatches(row, req.get('X-Owner-Secret'))) return res.status(403).json({ error: 'Only the creator can edit this gift.' });
  const parsed = giftSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid gift details.' });
  await store.update(req.params.id, JSON.stringify(parsed.data));
  res.json({ ok: true });
}));
app.delete('/api/gifts/:id', route(async (req, res) => {
  const row = await store.get(req.params.id);
  if (!row || row.revoked) return res.status(404).json({ error: 'Gift unavailable.' });
  if (!ownerMatches(row, req.get('X-Owner-Secret'))) return res.status(403).json({ error: 'Only the creator can delete this gift.' });
  await store.remove(req.params.id);
  res.json({ ok: true });
}));
app.post('/api/gifts/:id/complete', route(async (req, res) => {
  const row = await store.get(req.params.id);
  if (!row || row.revoked) return res.status(404).json({ error: 'Gift unavailable.' });
  const visitor = z.string().regex(/^[a-zA-Z0-9_-]{12,80}$/).safeParse(req.body?.visitorId);
  if (!visitor.success) return res.status(400).json({ error: 'Invalid visitor.' });
  await store.complete(req.params.id, visitor.data);
  res.json({ unlocked: true });
}));
app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found.' }));
app.use(express.static(path.join(root, 'dist')));
app.get('*', (_req, res) => res.sendFile(path.join(root, 'dist', 'index.html')));
app.use((error, _req, res, _next) => { console.error(error.message); res.status(500).json({ error: 'Something went wrong.' }); });
const port = Number(process.env.PORT || 3001);
app.listen(port, '0.0.0.0', () => console.log(`MelodyBuddy listening on ${port}`));
