-- ==============================================================================
-- PONDOK PESANTREN MIFTAHUL HUDA NGANJUK (PPMH)
-- Database Migration Script for Supabase PostgreSQL
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. TABEL PENDAFTAR (CALON SANTRI BARU)
CREATE TABLE IF NOT EXISTS public.pendaftar (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nomor_resi TEXT UNIQUE NOT NULL,
    nama_lengkap TEXT NOT NULL,
    nik VARCHAR(16) NOT NULL,
    jenis_kelamin CHAR(1) NOT NULL CHECK (jenis_kelamin IN ('L', 'P')),
    tempat_lahir TEXT NOT NULL,
    tanggal_lahir DATE NOT NULL,
    jenjang TEXT NOT NULL, -- 'pondok', 'mts', 'madin', 'ma', 'ra'
    asal_sekolah TEXT NOT NULL,
    wa_santri TEXT,
    
    -- Data Wali
    nama_wali TEXT NOT NULL,
    hubungan_wali TEXT NOT NULL,
    pekerjaan_wali TEXT NOT NULL,
    wa_wali TEXT NOT NULL,
    alamat_lengkap TEXT NOT NULL,
    
    -- Berkas URLs di Supabase Storage
    berkas_kk_url TEXT,
    berkas_akta_url TEXT,
    berkas_foto_url TEXT,
    
    -- Status Pendaftaran
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'menunggu_pembayaran', 'diterima', 'ditolak')),
    catatan_admin TEXT,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW())
);

-- Indexing for fast search and filtering
CREATE INDEX IF NOT EXISTS idx_pendaftar_resi ON public.pendaftar(nomor_resi);
CREATE INDEX IF NOT EXISTS idx_pendaftar_status ON public.pendaftar(status);
CREATE INDEX IF NOT EXISTS idx_pendaftar_jenjang ON public.pendaftar(jenjang);

-- 3. TABEL ARTIKEL (KABAR BERITA & AGENDA)
CREATE TABLE IF NOT EXISTS public.artikel (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    judul TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    ringkasan TEXT NOT NULL,
    konten TEXT NOT NULL,
    thumbnail_url TEXT,
    kategori TEXT NOT NULL, -- 'Prestasi', 'Wisuda', 'Bakti Sosial', 'Kajian', 'Pengumuman'
    penulis TEXT NOT NULL DEFAULT 'Redaksi PPMH',
    is_published BOOLEAN NOT NULL DEFAULT true,
    published_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW()),
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW())
);

CREATE INDEX IF NOT EXISTS idx_artikel_slug ON public.artikel(slug);
CREATE INDEX IF NOT EXISTS idx_artikel_kategori ON public.artikel(kategori);

-- 4. TABEL PENGATURAN (BANNER ALERT BERANDA)
CREATE TABLE IF NOT EXISTS public.pengaturan (
    id TEXT PRIMARY KEY DEFAULT 'banner',
    teks_banner TEXT NOT NULL,
    link_url TEXT DEFAULT '/pendaftaran',
    link_label TEXT DEFAULT 'Info Persyaratan →',
    is_active BOOLEAN NOT NULL DEFAULT true,
    updated_at TIMESTAMPTZ DEFAULT TIMEZONE('utc', NOW())
);

-- Seed Data Pengaturan Awal
INSERT INTO public.pengaturan (id, teks_banner, link_url, link_label, is_active)
VALUES (
    'banner',
    'Pendaftaran Santri Baru (PSB) TA 2025/2026 Gelombang 1 Telah Dibuka! Kuota Terbatas.',
    '/pendaftaran',
    'Info Persyaratan & Daftar →',
    true
)
ON CONFLICT (id) DO UPDATE 
SET teks_banner = EXCLUDED.teks_banner;

-- 5. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.pendaftar ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.artikel ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pengaturan ENABLE ROW LEVEL SECURITY;

-- Policy Pendaftar:
-- Publik dapat mendaftar (INSERT)
CREATE POLICY "Publik dapat mendaftar santri baru"
ON public.pendaftar FOR INSERT
TO public
WITH CHECK (true);

-- Admin (authenticated) dapat melihat, mengedit, dan menghapus seluruh pendaftar
CREATE POLICY "Admin mengelola data pendaftar"
ON public.pendaftar FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Policy Artikel:
-- Publik dapat membaca artikel yang sudah terbit (published)
CREATE POLICY "Publik dapat membaca artikel published"
ON public.artikel FOR SELECT
TO public
USING (is_published = true);

-- Admin dapat mengelola semua artikel
CREATE POLICY "Admin mengelola semua artikel"
ON public.artikel FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- Policy Pengaturan:
-- Publik dapat melihat pengaturan banner aktif
CREATE POLICY "Publik dapat melihat banner aktif"
ON public.pengaturan FOR SELECT
TO public
USING (true);

-- Admin dapat memperbarui banner
CREATE POLICY "Admin dapat mengedit pengaturan banner"
ON public.pengaturan FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- 6. STORAGE BUCKETS CONFIGURATION (Dijalankan di Supabase SQL Editor)
-- INSERT INTO storage.buckets (id, name, public) VALUES ('berkas-santri', 'berkas-santri', true) ON CONFLICT DO NOTHING;
-- INSERT INTO storage.buckets (id, name, public) VALUES ('artikel-media', 'artikel-media', true) ON CONFLICT DO NOTHING;

