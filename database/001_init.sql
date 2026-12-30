CREATE TABLE IF NOT EXISTS settings(key text PRIMARY KEY, value text NOT NULL);
CREATE TABLE IF NOT EXISTS users(id text PRIMARY KEY, name text NOT NULL, role text NOT NULL CHECK(role IN ('designer','customer')), code_hash text NOT NULL UNIQUE, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS projects(user_id text PRIMARY KEY REFERENCES users ON DELETE CASCADE, data jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now());
