-- Seed data for development
-- Note: In production, users are created through Supabase Auth

-- Example admin metrics
insert into public.admin_metrics (metric_key, metric_value) values
  ('total_readings', 0),
  ('total_users', 0),
  ('premium_users', 0),
  ('daily_active_users', 0);
