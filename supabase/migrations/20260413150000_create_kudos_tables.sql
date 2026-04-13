-- Sun* Kudos - Live Board database schema
-- Migration: Create all tables for the Kudos feature

-- Profiles table (extends Supabase auth.users with gamification attributes)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL DEFAULT '',
  email TEXT,
  avatar_url TEXT,
  department TEXT,
  star_count INTEGER NOT NULL DEFAULT 0,
  hero_title TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Departments reference table
CREATE TABLE IF NOT EXISTS departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Hashtags reference table
CREATE TABLE IF NOT EXISTS hashtags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Kudos messages
CREATE TABLE IF NOT EXISTS kudos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  images JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT kudos_no_self_send CHECK (sender_id != receiver_id)
);

-- Kudos-to-hashtags junction table (many-to-many)
CREATE TABLE IF NOT EXISTS kudos_hashtags (
  kudos_id UUID NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
  hashtag_id UUID NOT NULL REFERENCES hashtags(id) ON DELETE CASCADE,
  PRIMARY KEY (kudos_id, hashtag_id)
);

-- Hearts / likes on kudos
CREATE TABLE IF NOT EXISTS hearts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kudos_id UUID NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT hearts_unique_per_user UNIQUE (kudos_id, user_id)
);

-- Secret boxes (gamification gifts)
CREATE TABLE IF NOT EXISTS secret_boxes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  gift_description TEXT NOT NULL,
  opened BOOLEAN NOT NULL DEFAULT false,
  opened_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_kudos_created_at ON kudos(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_kudos_sender_id ON kudos(sender_id);
CREATE INDEX IF NOT EXISTS idx_kudos_receiver_id ON kudos(receiver_id);
CREATE INDEX IF NOT EXISTS idx_hearts_kudos_id ON hearts(kudos_id);
CREATE INDEX IF NOT EXISTS idx_hearts_user_id ON hearts(user_id);
CREATE INDEX IF NOT EXISTS idx_secret_boxes_user_id ON secret_boxes(user_id);
CREATE INDEX IF NOT EXISTS idx_kudos_hashtags_kudos_id ON kudos_hashtags(kudos_id);
CREATE INDEX IF NOT EXISTS idx_kudos_hashtags_hashtag_id ON kudos_hashtags(hashtag_id);

-- Row Level Security (RLS) policies
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE hashtags ENABLE ROW LEVEL SECURITY;
ALTER TABLE kudos ENABLE ROW LEVEL SECURITY;
ALTER TABLE kudos_hashtags ENABLE ROW LEVEL SECURITY;
ALTER TABLE hearts ENABLE ROW LEVEL SECURITY;
ALTER TABLE secret_boxes ENABLE ROW LEVEL SECURITY;

-- Profiles: all authenticated users can read public profile data
CREATE POLICY profiles_select ON profiles FOR SELECT TO authenticated USING (true);
CREATE POLICY profiles_update_own ON profiles FOR UPDATE TO authenticated USING (id = auth.uid());

-- Departments: all authenticated users can read
CREATE POLICY departments_select ON departments FOR SELECT TO authenticated USING (true);

-- Hashtags: all authenticated users can read
CREATE POLICY hashtags_select ON hashtags FOR SELECT TO authenticated USING (true);

-- Kudos: all authenticated can read; only sender can create
CREATE POLICY kudos_select ON kudos FOR SELECT TO authenticated USING (true);
CREATE POLICY kudos_insert ON kudos FOR INSERT TO authenticated WITH CHECK (sender_id = auth.uid());

-- Kudos hashtags: all authenticated can read; tied to kudos ownership
CREATE POLICY kudos_hashtags_select ON kudos_hashtags FOR SELECT TO authenticated USING (true);
CREATE POLICY kudos_hashtags_insert ON kudos_hashtags FOR INSERT TO authenticated
  WITH CHECK (EXISTS (SELECT 1 FROM kudos WHERE kudos.id = kudos_id AND kudos.sender_id = auth.uid()));

-- Hearts: all authenticated can read; only own likes can be created/deleted
CREATE POLICY hearts_select ON hearts FOR SELECT TO authenticated USING (true);
CREATE POLICY hearts_insert ON hearts FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());
CREATE POLICY hearts_delete ON hearts FOR DELETE TO authenticated USING (user_id = auth.uid());

-- Secret boxes: only owner can read and update
CREATE POLICY secret_boxes_select ON secret_boxes FOR SELECT TO authenticated USING (user_id = auth.uid());
CREATE POLICY secret_boxes_update ON secret_boxes FOR UPDATE TO authenticated USING (user_id = auth.uid());

-- Auto-create profile on user signup via trigger
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, name, email, avatar_url)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', ''),
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', '')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
