# Product Requirements Document (PRD)
**Project:** Website Sistem Informasi & Pendaftaran Online Pondok Pesantren Miftahul Huda Nganjuk
**Phase:** V1 (Minimum Viable Product)
**Tech Stack:** Next.js (App Router), Tailwind CSS, Supabase (PostgreSQL, Auth, Storage), Vercel.

## 1. Identitas Visual & UI/UX
* Tema Warna: Biru (Primary Blue) dipadukan dengan putih dan abu-abu terang.
* Tipografi: Sans-serif modern (Inter / Poppins).
* Pendekatan: Mobile-first dan responsif.

## 2. Arsitektur Infrastruktur
* Frontend & Routing: Next.js (App Router) dengan Tailwind CSS.
* Backend & Database: Supabase PostgreSQL (Free Tier).
* Autentikasi: Supabase Auth (Email & Password untuk Admin).
* File Storage: Supabase Storage (Upload dokumen & gambar langsung dari client-side).
* Deployment: Vercel (Penting: Setting `images: { unoptimized: true }` di `next.config.js`).

## 3. Fitur Front-Office (Area Publik)
* Top Banner Alert: Pita pengumuman dinamis di header (dikendalikan dari dashboard).
* Beranda (`/`): Hero section, CTA, dan ringkasan konten.
* Profil (`/profil`): Sejarah institusi, visi-misi, dan pengurus (Statis).
* Galeri (`/galeri`): Foto kegiatan dan fasilitas (Statis/Masonry).
* Blog (`/blog` & `/blog/[slug]`): Daftar dan detail berita dengan Dynamic Metadata untuk SEO.
* Pendaftaran (`/pendaftaran`):
  - Form multi-step berbasis state React (Data Santri -> Data Wali -> Upload Berkas) tanpa reload halaman.
  - Upload file KK/Akte langsung dari browser ke Supabase Storage.
  - Bagian FAQ (Accordion statis) di bawah form.
* Pendaftaran Sukses (`/pendaftaran/sukses`): 
  - Generate Nomor Resi otomatis (contoh: MH-2026-001).
  - Integrasi WhatsApp Handoff (Tombol CTA yang membuka WA web/app admin dengan pesan pre-filled berisi Nomor Resi).

## 4. Fitur Back-Office (Area Admin Terproteksi)
* Login (`/login`): Halaman masuk khusus admin.
* Dashboard (`/admin`): Statistik pendaftar & artikel, kontrol input Top Banner.
* Manajemen Pendaftar (`/admin/pendaftar`): 
  - Tabel data calon santri dengan filter/search.
  - Modal/Pop-up preview foto berkas (tanpa perlu download).
  - Dropdown pengubah status (Pending, Menunggu Pembayaran, Diterima).
  - Export data ke Excel/CSV.
  - Tombol klik-ke-WA untuk menghubungi wali santri.
* Manajemen Artikel (`/admin/artikel`): 
  - CRUD berita.
  - WYSIWYG Text Editor ringan (Tiptap / React-Quill).
  - Upload foto thumbnail.

## 5. Out of Scope (Batasan Proyek)
Fitur berikut TIDAK ADA dalam fase ini (untuk melindungi budget proyek):
- Payment Gateway / Virtual Account otomatis.
- Sistem Informasi Keuangan / SPP.
- E-Learning / Sistem Raport.
- Notifikasi Email/SMTP/SMS otomatis.