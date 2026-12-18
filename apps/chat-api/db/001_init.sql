-- BizForge chat core, schema v1 (specs/011-chat-core). Run as the database owner (scripts/migrate.ts).
-- Tenant isolation: every business table has tenant_id, RLS is ENABLED and FORCED, and the app connects as chat_app,
-- which owns nothing and has no BYPASSRLS. Each request runs in a transaction with SET LOCAL app.tenant_id.

CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS vector;

CREATE OR REPLACE FUNCTION app_tenant() RETURNS uuid LANGUAGE sql STABLE AS
$$ SELECT nullif(current_setting('app.tenant_id', true), '')::uuid $$;

CREATE TABLE IF NOT EXISTS tenants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  plan text NOT NULL DEFAULT 'chat_trial',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  public_key text NOT NULL UNIQUE,          -- what the website widget sends; not a secret
  name text NOT NULL,
  greeting jsonb NOT NULL DEFAULT '{}',     -- {vi, en, ja}
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Knowledge items. Only status = 'published' is ever read by the answer flow.
-- kind 'faq': answered verbatim without the model (not billable); kind 'fact': given to the model as evidence.
CREATE TABLE IF NOT EXISTS facts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  bot_id uuid NOT NULL REFERENCES bots(id) ON DELETE CASCADE,
  slug text NOT NULL,
  kind text NOT NULL DEFAULT 'fact' CHECK (kind IN ('fact', 'faq')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'approved', 'published', 'archived')),
  keys text[] NOT NULL DEFAULT '{}',        -- phrases customers use (aliases)
  content jsonb NOT NULL,                   -- {vi, en, ja}
  source jsonb NOT NULL DEFAULT '{}',       -- label shown as the citation {vi, en, ja}
  search_text text NOT NULL DEFAULT '',     -- normalized (no diacritics) keys + content, written by the app
  tsv tsvector GENERATED ALWAYS AS (to_tsvector('simple', search_text)) STORED,
  embedding vector(1024),                   -- reserved: embedding model not chosen yet
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (bot_id, slug)
);
CREATE INDEX IF NOT EXISTS facts_tsv ON facts USING gin (tsv);
CREATE INDEX IF NOT EXISTS facts_trgm ON facts USING gin (search_text gin_trgm_ops);
CREATE INDEX IF NOT EXISTS facts_bot_status ON facts (bot_id, status);

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  bot_id uuid NOT NULL REFERENCES bots(id) ON DELETE CASCADE,
  channel text NOT NULL DEFAULT 'web',
  state text NOT NULL DEFAULT 'ai' CHECK (state IN ('ai', 'human', 'closed')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id bigserial PRIMARY KEY,
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  conversation_id uuid NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('customer', 'ai', 'staff')),
  kind text,                                 -- answer | handoff | refuse | greeting | smalltalk | faq
  text text NOT NULL,
  citations jsonb NOT NULL DEFAULT '[]',     -- fact ids + labels
  reason text,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS messages_conv ON messages (conversation_id, id);

CREATE TABLE IF NOT EXISTS usage_events (
  id bigserial PRIMARY KEY,
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  bot_id uuid NOT NULL,
  conversation_id uuid,
  provider text NOT NULL,                    -- anthropic | deepseek | mock | none
  model text,
  tokens_in int NOT NULL DEFAULT 0,
  tokens_out int NOT NULL DEFAULT 0,
  billable boolean NOT NULL,                 -- counts toward the plan's monthly AI replies
  outcome text NOT NULL,                     -- answer | handoff | blocked | error
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS usage_month ON usage_events (tenant_id, created_at);

CREATE TABLE IF NOT EXISTS audit_logs (
  id bigserial PRIMARY KEY,
  tenant_id uuid NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  actor text NOT NULL,
  action text NOT NULL,
  target text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- RLS on every tenant-owned table, forced so even the owner is filtered when it is not a superuser.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['tenants', 'bots', 'facts', 'conversations', 'messages', 'usage_events', 'audit_logs'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format('DROP POLICY IF EXISTS tenant_isolation ON %I', t);
    IF t = 'tenants' THEN
      EXECUTE 'CREATE POLICY tenant_isolation ON tenants USING (id = app_tenant()) WITH CHECK (id = app_tenant())';
    ELSE
      EXECUTE format('CREATE POLICY tenant_isolation ON %I USING (tenant_id = app_tenant()) WITH CHECK (tenant_id = app_tenant())', t);
    END IF;
  END LOOP;
END $$;

-- The widget only knows a bot's public key. This is the single lookup that runs before the tenant is known;
-- it returns ids only, as the owner, and nothing else crosses tenants.
CREATE OR REPLACE FUNCTION resolve_bot(p_key text)
RETURNS TABLE (bot_id uuid, tenant_id uuid, plan text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT b.id, b.tenant_id, t.plan FROM bots b JOIN tenants t ON t.id = b.tenant_id WHERE b.public_key = p_key $$;
REVOKE ALL ON FUNCTION resolve_bot(text) FROM PUBLIC;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'chat_app') THEN
    CREATE ROLE chat_app LOGIN NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE;
  END IF;
END $$;
GRANT USAGE ON SCHEMA public TO chat_app;
GRANT SELECT, INSERT, UPDATE ON tenants, bots, facts, conversations, messages, usage_events, audit_logs TO chat_app;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO chat_app;
GRANT EXECUTE ON FUNCTION resolve_bot(text), app_tenant() TO chat_app;
