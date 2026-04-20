-- Enable UUID extension if not present
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Journal Entries table
CREATE TABLE IF NOT EXISTS journal_entries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT,
  content TEXT NOT NULL,
  type TEXT DEFAULT 'reflection',
  is_pinned BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Tags table
CREATE TABLE IF NOT EXISTS tags (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, name)
);

-- Create Entry Tags junction table
CREATE TABLE IF NOT EXISTS entry_tags (
  entry_id UUID NOT NULL REFERENCES journal_entries(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (entry_id, tag_id)
);

-- Enable RLS
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE entry_tags ENABLE ROW LEVEL SECURITY;

-- Policies for journal_entries
CREATE POLICY "select_own" ON journal_entries FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert_own" ON journal_entries FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own" ON journal_entries FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "delete_own" ON journal_entries FOR DELETE USING (auth.uid() = user_id);

-- Policies for tags
CREATE POLICY "select_own" ON tags FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert_own" ON tags FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own" ON tags FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "delete_own" ON tags FOR DELETE USING (auth.uid() = user_id);

-- Policies for entry_tags
CREATE POLICY "select_own" ON entry_tags FOR SELECT USING (
  EXISTS (SELECT 1 FROM journal_entries WHERE id = entry_id AND user_id = auth.uid())
);
CREATE POLICY "insert_own" ON entry_tags FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM journal_entries WHERE id = entry_id AND user_id = auth.uid())
);
CREATE POLICY "update_own" ON entry_tags FOR UPDATE USING (
  EXISTS (SELECT 1 FROM journal_entries WHERE id = entry_id AND user_id = auth.uid())
);
CREATE POLICY "delete_own" ON entry_tags FOR DELETE USING (
  EXISTS (SELECT 1 FROM journal_entries WHERE id = entry_id AND user_id = auth.uid())
);