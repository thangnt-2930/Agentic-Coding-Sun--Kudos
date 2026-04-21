-- Viết Kudo: add title, anonymous columns + kudo_mentions junction
-- Migration: extends existing kudos table to support the Send Kudos dialog

-- Add title (danh hiệu) and anonymous to kudos.
-- `title` keeps a DEFAULT '' so seed data and any legacy row stays valid.
-- New submissions enforce min(1) via the Zod schema at the API layer (createKudosSchema).
ALTER TABLE kudos
  ADD COLUMN IF NOT EXISTS title TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS anonymous BOOLEAN NOT NULL DEFAULT false;

-- Mentions junction (kudos_id, mentioned_user_id)
CREATE TABLE IF NOT EXISTS kudo_mentions (
  kudos_id UUID NOT NULL REFERENCES kudos(id) ON DELETE CASCADE,
  mentioned_user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (kudos_id, mentioned_user_id)
);

CREATE INDEX IF NOT EXISTS idx_kudo_mentions_user ON kudo_mentions(mentioned_user_id);

-- RLS
ALTER TABLE kudo_mentions ENABLE ROW LEVEL SECURITY;

CREATE POLICY kudo_mentions_select ON kudo_mentions
  FOR SELECT TO authenticated USING (true);

CREATE POLICY kudo_mentions_insert ON kudo_mentions
  FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM kudos WHERE kudos.id = kudos_id AND kudos.sender_id = auth.uid())
  );

-- Index for case-insensitive prefix search on title suggestions
CREATE INDEX IF NOT EXISTS idx_kudos_title_lower ON kudos (lower(title));

-- Storage bucket for kudo images (5 MB, jpeg/png/webp)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'kudo-images',
  'kudo-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Storage RLS: anyone can read; authenticated users can upload into their own folder
DROP POLICY IF EXISTS kudo_images_read ON storage.objects;
CREATE POLICY kudo_images_read ON storage.objects
  FOR SELECT TO public
  USING (bucket_id = 'kudo-images');

DROP POLICY IF EXISTS kudo_images_insert ON storage.objects;
CREATE POLICY kudo_images_insert ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (
    bucket_id = 'kudo-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );

DROP POLICY IF EXISTS kudo_images_delete ON storage.objects;
CREATE POLICY kudo_images_delete ON storage.objects
  FOR DELETE TO authenticated
  USING (
    bucket_id = 'kudo-images'
    AND (storage.foldername(name))[1] = auth.uid()::text
  );
