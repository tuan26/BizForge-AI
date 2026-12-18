-- Messenger channel (Phase 3, local prep). Page access tokens are NOT stored here: they come from the environment.

ALTER TABLE bots ADD COLUMN IF NOT EXISTS messenger_page_id text UNIQUE;
-- One conversation per person per bot per channel. For Messenger, external_user is the page-scoped id (PSID).
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS external_user text;
ALTER TABLE conversations ADD COLUMN IF NOT EXISTS last_customer_at timestamptz;
CREATE UNIQUE INDEX IF NOT EXISTS conversations_external ON conversations (bot_id, channel, external_user) WHERE external_user IS NOT NULL;
-- Platform message id (Messenger "mid"): webhooks can be delivered more than once, so each is processed once.
ALTER TABLE messages ADD COLUMN IF NOT EXISTS external_id text;
CREATE UNIQUE INDEX IF NOT EXISTS messages_external ON messages (tenant_id, external_id) WHERE external_id IS NOT NULL;
-- Outbound delivery result for channel messages: sent | failed:<reason> | blocked:<reason>. NULL for the web widget.
ALTER TABLE messages ADD COLUMN IF NOT EXISTS delivery text;

-- Webhook → bot. Same rule as resolve_bot: ids only, nothing else crosses tenants.
CREATE OR REPLACE FUNCTION resolve_page(p_page text)
RETURNS TABLE (bot_id uuid, tenant_id uuid, plan text, allowed_origins text[], is_demo boolean)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS
$$ SELECT b.id, b.tenant_id, t.plan, b.allowed_origins, b.is_demo FROM bots b JOIN tenants t ON t.id = b.tenant_id WHERE b.messenger_page_id = p_page $$;
REVOKE ALL ON FUNCTION resolve_page(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION resolve_page(text) TO chat_app;
