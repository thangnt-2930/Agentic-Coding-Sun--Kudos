-- Seed data for Sun* Kudos Live Board development
-- Run after migration: psql -f kudos_seed.sql

-- Departments
INSERT INTO departments (id, name) VALUES
  ('d1000000-0000-0000-0000-000000000001', 'CECV2'),
  ('d1000000-0000-0000-0000-000000000002', 'Education'),
  ('d1000000-0000-0000-0000-000000000003', 'D5'),
  ('d1000000-0000-0000-0000-000000000004', 'AI Lab'),
  ('d1000000-0000-0000-0000-000000000005', 'HR')
ON CONFLICT (name) DO NOTHING;

-- Hashtags
INSERT INTO hashtags (id, name) VALUES
  ('e1000000-0000-0000-0000-000000000001', 'Dedicated'),
  ('e1000000-0000-0000-0000-000000000002', 'Inspiring'),
  ('e1000000-0000-0000-0000-000000000003', 'Teamwork'),
  ('e1000000-0000-0000-0000-000000000004', 'Creative'),
  ('e1000000-0000-0000-0000-000000000005', 'Leadership'),
  ('e1000000-0000-0000-0000-000000000006', 'Innovation'),
  ('e1000000-0000-0000-0000-000000000007', 'Supportive'),
  ('e1000000-0000-0000-0000-000000000008', 'Passionate'),
  ('e1000000-0000-0000-0000-000000000009', 'Resilient'),
  ('e1000000-0000-0000-0000-000000000010', 'GoExtra')
ON CONFLICT (name) DO NOTHING;

-- Note: Profile and kudos seed data depends on auth.users existing.
-- For local development, create test users via Supabase Auth UI or CLI first,
-- then insert profiles, kudos, hearts, and secret_boxes referencing those user IDs.
