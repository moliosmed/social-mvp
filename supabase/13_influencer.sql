-- ============================================================
-- Molios Empire — Influencer status (Marketplace feature)
-- ============================================================

-- 1. Add influencer flag and niche to profiles table
ALTER TABLE profiles
  ADD COLUMN IF NOT EXISTS is_influencer boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS influencer_niche text;

-- 2. Index for fast lookup of influencers by niche
CREATE INDEX IF NOT EXISTS idx_profiles_influencer ON profiles(is_influencer, influencer_niche);

-- 3. Policy: Everyone can view influencer status (for marketplace)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON profiles;
CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "Service role manages profiles" ON profiles;
CREATE POLICY "Service role manages profiles" ON profiles
  FOR ALL TO service_role USING (true) WITH CHECK (true);

-- 4. Sample default influencer entry (optional: you can remove if not needed)
-- INSERT INTO profiles (id, is_influencer, influencer_niche)
-- SELECT auth.users.id, false, NULL
-- FROM auth.users
-- ON CONFLICT (id) DO NOTHING;