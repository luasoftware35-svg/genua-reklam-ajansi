-- Catch-up migration for live CMS columns used by the public site and admin panel.
-- Safe to re-run: ADD COLUMN IF NOT EXISTS only. Does not drop or rewrite existing rows.
-- Do not apply until reviewed.

ALTER TABLE site_settings
  ADD COLUMN IF NOT EXISTS portfolio_hero_eyebrow TEXT DEFAULT 'Seçilmiş İşler',
  ADD COLUMN IF NOT EXISTS portfolio_hero_title TEXT DEFAULT 'Stratejiyle başlayan, sonuçla kanıtlanan projeler.',
  ADD COLUMN IF NOT EXISTS portfolio_hero_description TEXT DEFAULT 'Farklı sektörlerde markaların görünürlüğünü, iletişim kalitesini ve dönüşüm performansını büyüttüğümüz çalışmalardan seçkiler.',
  ADD COLUMN IF NOT EXISTS team_spotify_eyebrow TEXT DEFAULT 'Ofis Ritmi',
  ADD COLUMN IF NOT EXISTS team_spotify_title TEXT DEFAULT 'Ekibimizin dinledikleri',
  ADD COLUMN IF NOT EXISTS team_spotify_description TEXT DEFAULT 'Strateji toplantılarından gece yarısı teslimatlarına — Genua ofisinde dönen playlist.',
  ADD COLUMN IF NOT EXISTS team_spotify_url TEXT,
  ADD COLUMN IF NOT EXISTS team_spotify_cover_url TEXT;

ALTER TABLE client_logos
  ADD COLUMN IF NOT EXISTS initials TEXT,
  ADD COLUMN IF NOT EXISTS is_public_client BOOLEAN DEFAULT FALSE,
  ADD COLUMN IF NOT EXISTS is_collapsed BOOLEAN DEFAULT FALSE;

-- Public site and admin use resume_content. There is no team_members.resume column in code.
ALTER TABLE team_members
  ADD COLUMN IF NOT EXISTS resume_content TEXT;
