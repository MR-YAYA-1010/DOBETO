CREATE TABLE IF NOT EXISTS github_sync_test (
    id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    note       TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Supabase: always enable RLS (no policy = closed to the public)
ALTER TABLE github_sync_test ENABLE ROW LEVEL SECURITY;

INSERT INTO github_sync_test (note) VALUES ('Hello from GitHub');
