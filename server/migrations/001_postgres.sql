CREATE TABLE IF NOT EXISTS gifts (
  id TEXT PRIMARY KEY,
  owner_hash TEXT NOT NULL,
  payload JSONB NOT NULL,
  revoked BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS gift_plays (
  gift_id TEXT NOT NULL REFERENCES gifts(id),
  visitor_id TEXT NOT NULL,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (gift_id, visitor_id)
);
