import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGraduationCap,
  faArrowRight,
  faShieldHalved,
  faBookOpen,
  faUsers,
  faCircleCheck,
  faBuilding,
  faAward,
  faChevronRight,
  faSchool,
  faStar,
  faCalendarDay,
} from "@fortawesome/free-solid-svg-icons";

export default function HomePage() {
  return (
    <div className="w-full flex flex-col">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-low via-surface to-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Hero Left (7 cols) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container text-primary text-xs font-bold tracking-wide ring-1 ring-primary/20">
              <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
              <span>Pesantren Salafiyah &amp; Pendidikan Terpadu • Est. 1858</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] font-extrabold tracking-tight leading-[1.2]">
              Membentuk Generasi Cerdas dan{" "}
              <span className="text-primary underline decoration-secondary decoration-4 underline-offset-8">
                Berakhlak Mulia
              </span>
            </h1>

            <p className="text-base lg:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Lembaga pendidikan Islam di lereng Gunung Wilis Nganjuk yang memadukan kemurnian sanad kitab turats klasik, pembinaan akhlakul karimah, dan kecakapan kurikulum modern untuk mencetak santri muttaqien berwawasan luas.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto">
              <Link
                href="/pendaftaran"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-container text-white font-semibold text-sm lg:text-base px-7 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
              >
                <span>Daftar Sekarang (PSB)</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
              </Link>
              <Link
                href="/profil"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-sm lg:text-base px-6 py-3.5 rounded-xl transition-all"
              >
                <FontAwesomeIcon icon={faBookOpen} className="w-4 h-4" />
                <span>Pelajari Profil & Sejarah</span>
              </Link>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-3 w-full max-w-lg">
              <div className="flex flex-col bg-surface-container-lowest p-3.5 sm:p-4 rounded-xl border border-surface-container shadow-xs">
                <span className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">1858</span>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-1">
                  Didirikan
                </span>
              </div>
              <div className="flex flex-col bg-surface-container-lowest p-3.5 sm:p-4 rounded-xl border border-surface-container shadow-xs">
                <span className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">15+</span>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-1">
                  Asatidz Ahli
                </span>
              </div>
              <div className="flex flex-col bg-surface-container-lowest p-3.5 sm:p-4 rounded-xl border border-surface-container shadow-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-secondary tracking-tight">Terpadu</span>
                  <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-1">
                  Salaf & Formal
                </span>
              </div>
            </div>
          </div>

          {/* Hero Right (5 cols) */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <div className="relative w-full max-w-lg lg:max-w-none">
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary-fixed/40 rounded-full blur-3xl -z-10" />
              <div className="overflow-hidden rounded-2xl shadow-xl border border-surface-container bg-white">
                <div className="relative h-[360px] sm:h-[420px] w-full bg-gradient-to-b from-white via-slate-50 to-surface-container-low flex items-center justify-center">
                  <Image
                    src="/images/masyayikh-hero.jpg"
                    alt="Masyayikh dan Pengasuh Pondok Pesantren Miftahul Huda Nganjuk"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-contain p-2 sm:p-3 transition-transform duration-500 hover:scale-[1.02]"
                    priority
                  />
                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-xl shadow-md border border-slate-200/90 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                      <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-[#0f172a] truncate">
                        Masyayikh &amp; Pengasuh Pesantren
                      </p>
                      <p className="text-[11px] sm:text-xs text-slate-500 truncate">
                        Penerus Sanad Perjuangan Ulama Salaf
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sekilas Tentang Pesantren & Tradisi Salaf */}
      <section className="w-full bg-surface-container-low py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-y border-surface-container">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-16">
          {/* Left: Image with Badge */}
          <div className="relative order-2 md:order-1">
            <div className="overflow-hidden rounded-2xl shadow-md border border-surface-container bg-surface-container-lowest">
              <div className="relative h-[380px] sm:h-[420px] w-full">
                <Image
                  src="/images/santri-ngaji.png"
                  alt="Kang Santri Ngaji Kitab Kuning di Pondok Pesantren Miftahul Huda"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 sm:-bottom-6 left-4 right-4 sm:right-auto sm:left-6 bg-inverse-surface text-inverse-on-surface p-4 sm:p-5 rounded-2xl shadow-xl max-w-xs flex items-center gap-3.5 border border-surface-container-highest/20">
              <div className="w-11 h-11 rounded-xl bg-primary flex items-center justify-center shrink-0 text-white shadow-sm">
                <FontAwesomeIcon icon={faGraduationCap} className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-secondary-fixed block uppercase tracking-wider">
                  Sanad Diponegoro 1858
                </span>
                <span className="text-xs text-inverse-on-surface/90 font-medium leading-relaxed">
                  Diasuh KH. Maftuh Hidayatullah & Ibu Nyai Irkamah
                </span>
              </div>
            </div>
          </div>

          {/* Right: Narrative */}
          <div className="order-1 md:order-2 flex flex-col items-start gap-5">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container text-primary text-xs font-bold tracking-wide">
              Tentang Ma&apos;had
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#0f172a] font-bold leading-tight tracking-tight">
              Menjaga Tradisi Salafus Shalih, Merengkuh Kemajuan Zaman
            </h2>
            <p className="text-sm lg:text-base text-slate-600 leading-relaxed">
              Pondok Pesantren Miftahul Huda berakar dari perjuangan dakwah KH. Syaribun (Haji Khosois), salah satu eks-laskar Pangeran Diponegoro pada tahun 1858 di Cerme Barat, Pace, Nganjuk. Kami menjaga kemurnian sanad keilmuan Ahlussunnah wal Jama&apos;ah An-Nahdliyah dengan kajian kitab kuning bermetode makna gandul.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full pt-1">
              <div className="flex items-start gap-3 bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container shadow-xs">
                <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[#0f172a]">Kutubut Turats</span>
                  <span className="text-xs text-slate-500 leading-relaxed">Kajian Fathul Qarib, Alfiyah, & Tafsir Jalalain</span>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container shadow-xs">
                <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[#0f172a]">Bimbingan Ruhani 24 Jam</span>
                  <span className="text-xs text-slate-500 leading-relaxed">Didampingi asatidz dan pengasuh berdedikasi</span>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container shadow-xs">
                <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[#0f172a]">Qiro&apos;ah &amp; Tartil Qur&apos;an</span>
                  <span className="text-xs text-slate-500 leading-relaxed">Bimbingan membaca Al-Qur&apos;an tartil, makhraj, dan tajwid</span>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container shadow-xs">
                <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-[#0f172a]">Legalitas Terdaftar</span>
                  <span className="text-xs text-slate-500 leading-relaxed">NSP: 510335180029 & Yayasan Resmi</span>
                </div>
              </div>
            </div>

            <Link
              href="/profil"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-container transition-colors pt-2 group"
            >
              <span>Baca Profil Lengkap & Sejarah 1858</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Program Pendidikan Unggulan */}
      <section className="w-full bg-surface-container-lowest py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-surface-container w-fit mx-auto">
              Kurikulum & Unit Lembaga
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl text-[#0f172a] font-bold tracking-tight">
              Program Pendidikan Terpadu
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Pilihan jenjang bimbingan untuk mendidik putra-putri Anda dari usia dini hingga mahir kajian kitab kuning dan ilmu syariat.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <FontAwesomeIcon icon={faBookOpen} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-primary uppercase tracking-wider block">
                    Salafiyah Mu&apos;tabarah
                  </span>
                  <h3 className="text-lg font-bold text-[#0f172a] mt-1 group-hover:text-primary transition-colors">
                    Pondok Pesantren Salafiyah
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Kajian gramatika Arab (Jurumiyah, Imrithy, Alfiyah), fiqih Fathul Qarib, tasawuf, dan akhlak dengan metode sorogan dan bandongan.
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between text-xs font-bold text-primary">
                <span>Sorogan &amp; Bandongan</span>
                <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <FontAwesomeIcon icon={faSchool} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block">
                    Diniyah Berjenjang
                  </span>
                  <h3 className="text-lg font-bold text-[#0f172a] mt-1 group-hover:text-secondary transition-colors">
                    Madrasah Diniyah
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Madrasah Diniyah Sabilil Muttaqin menyelenggarakan pembelajaran ilmu syariat, nahwu shorof, fiqih, dan akhlak secara klasikal berjenjang.
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between text-xs font-bold text-secondary">
                <span>Madin Sabilil Muttaqin</span>
                <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-surface-container-low rounded-2xl p-6 border border-surface-container shadow-sm hover:shadow-md transition-all flex flex-col justify-between group">
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <FontAwesomeIcon icon={faStar} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-primary uppercase tracking-wider block">
                    Pendidikan Al-Qur&apos;an
                  </span>
                  <h3 className="text-lg font-bold text-[#0f172a] mt-1 group-hover:text-primary transition-colors">
                    TPQ Sabilil Muttaqin
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Taman Pendidikan Al-Qur&apos;an untuk penguatan dasar membaca Al-Qur&apos;an secara tartil, tajwid, dan pembiasaan ibadah sejak usia dasar.
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between text-xs font-bold text-primary">
                <span>Tartil &amp; Tajwid Dasar</span>
                <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
              </div>
            </div>

            {/* Card 4: RA Plus */}
            <Link
              href="/ra"
              className="bg-surface-container-low rounded-2xl p-6 border border-surface-container shadow-sm hover:shadow-md transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <FontAwesomeIcon icon={faAward} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block">
                    Anak Usia Dini
                  </span>
                  <h3 className="text-lg font-bold text-[#0f172a] mt-1 group-hover:text-secondary transition-colors">
                    RA Plus Miftahul Huda
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed mt-2">
                    Raudhatul Athfal (TK Islam) berbasis adab Qur&apos;ani, pengenalan iqra&apos; tilawati &amp; doa harian, serta stimulasi fitrah bermain anak.
                  </p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-surface-container flex items-center justify-between text-xs font-bold text-secondary">
                <span>Pelajari Program RA →</span>
                <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Suasana Kampus & Kegiatan Santri (Galeri Teaser) */}
      <section className="w-full bg-surface-container-low py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-surface-container">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-widest">
                Dokumentasi Lingkungan
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0f172a] mt-1">
                Keseharian & Fasilitas Ma&apos;had
              </h2>
            </div>
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
            >
              <span>Lihat Semua Foto Galeri</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="group relative h-64 rounded-2xl overflow-hidden shadow-sm border border-surface-container">
              <Image
                src="/images/haflah-ppmh.jpg"
                alt="Haflah Akhirussanah Pondok Pesantren Miftahul Huda"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex items-end p-4">
                <span className="text-white text-sm font-bold">Haflah Santri & Wisuda</span>
              </div>
            </div>

            <div className="group relative h-64 rounded-2xl overflow-hidden shadow-sm border border-surface-container">
              <Image
                src="/images/asatidz.jpg"
                alt="Dewan Asatidz Pondok Pesantren Miftahul Huda Nganjuk"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex items-end p-4">
                <span className="text-white text-sm font-bold">Dewan Asatidz & Masyayikh</span>
              </div>
            </div>

            <div className="group relative h-64 rounded-2xl overflow-hidden shadow-sm border border-surface-container">
              <Image
                src="/images/kbm-madin.jpg"
                alt="KBM Madrasah Diniyah Sabilil Muttaqin"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex items-end p-4">
                <span className="text-white text-sm font-bold">KBM Madrasah Diniyah</span>
              </div>
            </div>

            <div className="group relative h-64 rounded-2xl overflow-hidden shadow-sm border border-surface-container">
              <Image
                src="/images/ziarah-santri.jpg"
                alt="Ziarah Santri Pondok Pesantren Miftahul Huda"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex items-end p-4">
                <span className="text-white text-sm font-bold">Ziarah & Rihlah Ilmiah</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Pendaftaran Santri Baru */}
      <section className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-gradient-to-br from-primary via-primary-container to-[#1e3a8a] p-8 sm:p-12 lg:p-16 text-white shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute left-10 -top-10 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider w-fit">
                <FontAwesomeIcon icon={faStar} className="w-3.5 h-3.5 text-secondary-fixed" />
                <span>Penerimaan Santri Baru TA 2025/2026 Dibuka</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                Bina Karakter Qur&apos;ani Buah Hati Bersama Pesantren Miftahul Huda
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Pendaftaran daring mudah dan cepat tanpa harus datang langsung. Kuota kamar santri putra dan putri terbatas untuk gelombang 1.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto shrink-0">
              <Link
                href="/pendaftaran"
                className="inline-flex items-center justify-center gap-2.5 bg-white text-primary hover:bg-surface-container-low font-bold text-sm lg:text-base px-8 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
              >
                <span>Daftar Sekarang Online</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
              </Link>
              <Link
                href="/kontak"
                className="inline-flex items-center justify-center gap-2 bg-white/15 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm lg:text-base px-6 py-3.5 rounded-xl transition-all"
              >
                <span>Konsultasi Panitia</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
