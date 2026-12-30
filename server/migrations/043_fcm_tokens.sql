-- Firebase Cloud Messaging device tokens (Flutter apps, and any future FCM client).
-- Idempotent: safe to run on every server start.

CREATE TABLE IF NOT EXISTS fcm_tokens (
  id          SERIAL PRIMARY KEY,
  token       TEXT NOT NULL UNIQUE,
  user_id     INT REFERENCES users(id) ON DELETE CASCADE,
  platform    TEXT NOT NULL DEFAULT 'android',
  app         TEXT NOT NULL,
  created_at  TIMESTAMPTZ DEFAULT NOW(),
  updated_at  TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_fcm_tokens_user ON fcm_tokens(user_id);
CREATE INDEX IF NOT EXISTS idx_fcm_tokens_app  ON fcm_tokens(app);
