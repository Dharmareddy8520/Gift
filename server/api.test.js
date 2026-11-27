import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { demoGift } from '../src/model';

const dir = mkdtempSync(path.join(tmpdir(), 'melodybuddy-test-'));
const port = 40000 + Math.floor(Math.random() * 10000);
const base = `http://127.0.0.1:${port}`;
let server;
beforeAll(async () => {
  server = spawn(process.execPath, ['server/index.js'], { cwd: process.cwd(), env: { ...process.env, DATA_DIR: dir, PORT: String(port) }, stdio: 'ignore' });
  for (let i = 0; i < 50; i++) {
    try { if ((await fetch(`${base}/api/health`)).ok) return; } catch { /* server starting */ }
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('API did not start');
});
afterAll(async () => {
  if (server && server.exitCode === null) {
    const exited = new Promise(resolve => server.once('exit', resolve));
    server.kill();
    await exited;
  }
  rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
});

describe('gift API', () => {
  it('publishes a private link, validates input, and protects owner actions', async () => {
    const invalid = await fetch(`${base}/api/gifts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({}) });
    expect(invalid.status).toBe(400);
    const created = await fetch(`${base}/api/gifts`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(demoGift) });
    expect(created.status).toBe(201);
    const { id, ownerSecret } = await created.json();
    expect(id.length).toBeGreaterThan(20);
    expect((await (await fetch(`${base}/api/gifts/${id}`)).json()).recipient).toBe('Alex');
    expect((await fetch(`${base}/api/gifts/${id}`, { method: 'DELETE' })).status).toBe(403);
    expect((await fetch(`${base}/api/gifts/${id}`, { method: 'DELETE', headers: { 'X-Owner-Secret': ownerSecret } })).status).toBe(200);
    expect((await fetch(`${base}/api/gifts/${id}`)).status).toBe(404);
  });
});
