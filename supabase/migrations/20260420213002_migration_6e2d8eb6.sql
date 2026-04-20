-- Create Goals table
CREATE TABLE IF NOT EXISTS goals (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'not_started',
  category TEXT,
  progress INTEGER DEFAULT 0,
  target_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Milestones table
CREATE TABLE IF NOT EXISTS milestones (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  goal_id UUID NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  target_date TIMESTAMP WITH TIME ZONE,
  position INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Goal Progress table
CREATE TABLE IF NOT EXISTS goal_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  goal_id UUID NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  progress_value INTEGER NOT NULL,
  note TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Goal Insights table
CREATE TABLE IF NOT EXISTS goal_insights (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  goal_id UUID NOT NULL REFERENCES goals(id) ON DELETE CASCADE,
  insight TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE goal_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE goal_insights ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "select_own_goals" ON goals FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert_own_goals" ON goals FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_goals" ON goals FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "delete_own_goals" ON goals FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "select_own_milestones" ON milestones FOR SELECT USING (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);
CREATE POLICY "insert_own_milestones" ON milestones FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);
CREATE POLICY "update_own_milestones" ON milestones FOR UPDATE USING (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);
CREATE POLICY "delete_own_milestones" ON milestones FOR DELETE USING (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);

CREATE POLICY "select_own_goal_progress" ON goal_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert_own_goal_progress" ON goal_progress FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "update_own_goal_progress" ON goal_progress FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "delete_own_goal_progress" ON goal_progress FOR DELETE USING (auth.uid() = user_id);

CREATE POLICY "select_own_goal_insights" ON goal_insights FOR SELECT USING (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);
CREATE POLICY "insert_own_goal_insights" ON goal_insights FOR INSERT WITH CHECK (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);
CREATE POLICY "update_own_goal_insights" ON goal_insights FOR UPDATE USING (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);
CREATE POLICY "delete_own_goal_insights" ON goal_insights FOR DELETE USING (
  EXISTS (SELECT 1 FROM goals WHERE id = goal_id AND user_id = auth.uid())
);