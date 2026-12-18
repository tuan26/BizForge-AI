-- Phase 2c + 3 (local): widget settings per bot, staff replies, inbox ordering. Idempotent like 001.

-- Sites allowed to embed the widget (exact origins, e.g. https://example.vn). Empty = any site (demo bots only).
ALTER TABLE bots ADD COLUMN IF NOT EXISTS allowed_origins text[] NOT NULL DEFAULT '{}';
-- Demo bots (fictional concept brands) always show the "Demo" label in the widget.
ALTER TABLE bots ADD COLUMN IF NOT EXISTS is_demo boolean NOT NULL DEFAULT false;
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS last_message_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS needs_staff boolean NOT NULL DEFAULT false;
-- Staff-facing reason for an AI message (handoff category). Customers never see it.
CREATE INDEX IF NOT EXISTS conversations_inbox ON conversations (tenant_id, needs_staff DESC, last_message_at DESC);
CREATE INDEX IF NOT EXISTS messages_conv ON messages (conversation_id, id);

-- The widget's first call: still ids only, plus what the widget needs to render and check the embedding site.
DROP FUNCTION IF EXISTS resolve_bot(text);
CREATE FUNCTION resolve_bot(p_key text)
RETURNS TABLE (bot_id uuid, tenant_id uuid, plan text, allowed_origins text[], is_demo boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT b.id, b.tenant_id, t.plan, b.allowed_origins, b.is_demo FROM bots b JOIN tenants t ON t.id = b.tenant_id WHERE b.public_key = p_key $$;
REVOKE ALL ON FUNCTION resolve_bot(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION resolve_bot(text) TO chat_app;
