-- SubQ Database Schema
-- Run this in the Supabase SQL Editor to set up your database

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  xp INTEGER NOT NULL DEFAULT 0,
  level INTEGER NOT NULL DEFAULT 1,
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  last_log_date DATE,
  subscription_tier TEXT NOT NULL DEFAULT 'free' CHECK (subscription_tier IN ('free', 'pro', 'lifetime')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Peptide reference database
CREATE TABLE peptides (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  typical_dose_mcg INTEGER NOT NULL,
  half_life_hours NUMERIC NOT NULL,
  storage_notes TEXT NOT NULL DEFAULT '',
  description TEXT NOT NULL DEFAULT '',
  icon_name TEXT NOT NULL DEFAULT 'healing'
);

-- User protocols / cycles
CREATE TABLE protocols (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  peptide_id TEXT REFERENCES peptides(id),
  name TEXT NOT NULL,
  dose_mcg INTEGER NOT NULL,
  frequency TEXT NOT NULL DEFAULT 'daily',
  time_of_day TIME NOT NULL DEFAULT '08:00',
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  end_date DATE,
  is_active BOOLEAN NOT NULL DEFAULT true,
  vial_mg NUMERIC NOT NULL DEFAULT 0,
  bac_water_ml NUMERIC NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Dose logs
CREATE TABLE dose_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  protocol_id UUID NOT NULL REFERENCES protocols(id) ON DELETE CASCADE,
  logged_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  dose_mcg INTEGER NOT NULL,
  injection_site TEXT NOT NULL,
  notes TEXT DEFAULT '',
  xp_earned INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Achievements
CREATE TABLE achievements (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'star',
  xp_reward INTEGER NOT NULL DEFAULT 0,
  condition_type TEXT NOT NULL,
  condition_value INTEGER NOT NULL DEFAULT 1
);

-- User unlocked achievements
CREATE TABLE user_achievements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Saved calculations
CREATE TABLE saved_calculations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  peptide_name TEXT NOT NULL,
  vial_mg NUMERIC NOT NULL,
  bac_water_ml NUMERIC NOT NULL,
  desired_dose_mcg INTEGER NOT NULL,
  units_per_dose NUMERIC NOT NULL,
  total_doses INTEGER NOT NULL,
  scanned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_protocols_user_id ON protocols(user_id);
CREATE INDEX idx_protocols_active ON protocols(user_id, is_active);
CREATE INDEX idx_dose_logs_user_id ON dose_logs(user_id);
CREATE INDEX idx_dose_logs_logged_at ON dose_logs(user_id, logged_at DESC);
CREATE INDEX idx_user_achievements_user_id ON user_achievements(user_id);

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE protocols ENABLE ROW LEVEL SECURITY;
ALTER TABLE dose_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_calculations ENABLE ROW LEVEL SECURITY;
ALTER TABLE peptides ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;

-- Profiles: users can only read/update their own profile
CREATE POLICY "Users can view own profile" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Protocols: users can CRUD their own
CREATE POLICY "Users can view own protocols" ON protocols FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own protocols" ON protocols FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own protocols" ON protocols FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own protocols" ON protocols FOR DELETE USING (auth.uid() = user_id);

-- Dose logs: users can CRUD their own
CREATE POLICY "Users can view own dose logs" ON dose_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own dose logs" ON dose_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own dose logs" ON dose_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own dose logs" ON dose_logs FOR DELETE USING (auth.uid() = user_id);

-- User achievements: users can view/insert their own
CREATE POLICY "Users can view own achievements" ON user_achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own achievements" ON user_achievements FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Saved calculations: users can CRUD their own
CREATE POLICY "Users can view own calculations" ON saved_calculations FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own calculations" ON saved_calculations FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can delete own calculations" ON saved_calculations FOR DELETE USING (auth.uid() = user_id);

-- Peptides: everyone can read (reference data)
CREATE POLICY "Everyone can view peptides" ON peptides FOR SELECT TO authenticated USING (true);

-- Achievements: everyone can read (reference data)
CREATE POLICY "Everyone can view achievements" ON achievements FOR SELECT TO authenticated USING (true);

-- Auto-create profile on user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', 'Researcher'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();
