import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChildren,
  faShapes,
  faStar,
  faShieldHalved,
  faCheck,
  faArrowRight,
  faBookOpen,
  faHeart,
  faPuzzlePiece,
  faFaceSmile,
  faClock,
  faLocationDot,
  faPhone,
  faSchool,
  faUsers,
  faCircleCheck,
  faGraduationCap,
  faReceipt,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import PsbBiayaTable from "@/components/pendaftaran/PsbBiayaTable";

export const metadata: Metadata = {
  title: "RA Plus Miftahul Huda | Raudhatul Athfal & TK Islam Cerme Pace Nganjuk",
  description:
    "Raudhatul Athfal (TK Islam) Plus Miftahul Huda Cerme, Pace, Nganjuk. Pendidikan anak usia dini berbasis adab Qur'ani, pengenalan iqra' tilawati, dan bermain bermakna di lingkungan pesantren asri.",
  keywords: [
    "RA Miftahul Huda Nganjuk",
    "Raudhatul Athfal Nganjuk",
    "TK Islam Pace Nganjuk",
    "PAUD Islam Miftahul Huda",
    "Sekolah TK Unggulan Nganjuk",
    "Pendaftaran RA Miftahul Huda",
  ],
};

const PROGRAM_PILLARS = [
  {
    icon: faBookOpen,
    color: "from-blue-500 to-indigo-600",
    bgLight: "bg-blue-50 text-blue-700 border-blue-200",
    title: "Pembiasaan Qur'ani & Doa Harian",
    desc: "Metode pembelajaran yang menyenangkan untuk mengenalkan huruf hijaiyah, iqra' tilawati, doa harian, dan adab islami tanpa beban pada anak.",
  },
  {
    icon: faHeart,
    color: "from-emerald-500 to-teal-600",
    bgLight: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Pembiasaan Adab & Sholat",
    desc: "Praktik langsung wudhu mandiri, sholat dhuha berjamaah, salam-senyum-sapa, serta adab makan dan berbicara santun ala santri cilik.",
  },
  {
    icon: faShapes,
    color: "from-amber-500 to-orange-600",
    bgLight: "bg-amber-50 text-amber-700 border-amber-200",
    title: "Literasi & Numerasi Play-Based",
    desc: "Mengenal huruf hijaiyah, fonik alfabet latin, dan konsep angka melalui sentra bermain kreatif yang membangkitkan rasa ingin tahu anak.",
  },
  {
    icon: faChildren,
    color: "from-purple-500 to-pink-600",
    bgLight: "bg-purple-50 text-purple-700 border-purple-200",
    title: "Bilingual Edukatif Sederhana",
    desc: "Pengenalan kosakata dasar bahasa Arab dan bahasa Inggris melalui lagu edukatif, cerita bergambar, dan instruksi kelas harian.",
  },
  {
    icon: faPuzzlePiece,
    color: "from-rose-500 to-red-600",
    bgLight: "bg-rose-50 text-rose-700 border-rose-200",
    title: "Sentra Motorik & Kreativitas",
    desc: "Melatih motorik halus dan kasar lewat melukis, meronce, balok rancang bangun, senam irama ceria, dan permainan tradisional outdoor.",
  },
  {
    icon: faShieldHalved,
    color: "from-cyan-500 to-blue-600",
    bgLight: "bg-cyan-50 text-cyan-700 border-cyan-200",
    title: "Lingkungan Pesantren yang Asri",
    desc: "Berada di dalam kawasan hijau Pondok Pesantren Miftahul Huda di lereng Gunung Wilis, aman dari lalu lintas ramai dan sarat atmosfer berkah.",
  },
];

const KELAS_JENJANG = [
  {
    level: "Kelompok A (Kelas Kecil)",
    usia: "Usia 4 – 5 Tahun",
    tagline: "Fase Adaptasi & Pembiasaan Kemandirian",
    points: [
      "Sosialisasi bersahabat dan empati dengan teman sebaya",
      "Kemandirian toilet training dan merapikan perlengkapan pribadi",
      "Mengenal huruf hijaiyah tunggal & pengenalan bacaan surat pendek harian",
      "Doa-doa harian (makan, tidur, keluar rumah, kedua orang tua)",
      "Stimulasi sensori motorik dan eksplorasi bahan alam",
    ],
  },
  {
    level: "Kelompok B (Kelas Besar)",
    usia: "Usia 5 – 6 Tahun",
    tagline: "Fase Kesiapan Masuk Madrasah Ibtidaiyah / SD",
    points: [
      "Kesiapan pra-literasi: membaca suku kata dan menulis huruf rapi",
      "Kesiapan numerasi: konsep hitung dasar, penjumlahan benda, pola visual",
      "Pembiasaan membaca iqra' tilawati dan bacaan surat pendek sholat",
      "Praktik gerakan dan bacaan sholat fardhu secara mandiri",
      "Kemampuan berkomunikasi santun dan memecahkan masalah sederhana",
    ],
  },
];

const FASILITAS_RA = [
  {
    title: "Ruang Kelas Ceria & Sejuk",
    desc: "Ruang belajar berpendingin udara (AC), pencahayaan alami optimal, dan furnitur ergonomis ramah anak.",
  },
  {
    title: "Playground Outdoor Asri",
    desc: "Arena permainan luar ruangan berlantai aman, dilengkapi ayunan, perosotan, jungkat-jungkit, dan taman bunga.",
  },
  {
    title: "Pojok Baca & Mini Library",
    desc: "Koleksi buku cerita bergambar Islami, ensiklopedia cilik, dan fabel moral untuk menumbuhkan minat baca sejak dini.",
  },
  {
    title: "Musholla Pembiasaan Ibadah",
    desc: "Sarana ibadah yang bersih dan nyaman untuk latihan sholat dhuha berjamaah dan tadarus tartil.",
  },
  {
    title: "Alat Permainan Edukatif (APE)",
    desc: "Alat peraga edukasi terstandar nasional untuk melatih logika matematika, koordinasi mata-tangan, dan spasial.",
  },
  {
    title: "Antar-Jemput Nyaman (Opsional)",
    desc: "Fasilitas armada jemputan bagi santri cilik yang berdomisili di sekitar wilayah Pace dan Nganjuk.",
  },
];

export default function RaPage() {
  return (
    <div className="w-full flex flex-col bg-surface">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden py-12 sm:py-18 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-low via-surface to-surface">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
              <Link href="/" className="hover:text-primary transition-colors">
                Beranda
              </Link>
              <span className="text-slate-400">/</span>
              <span className="text-secondary font-bold">Pendidikan Anak Usia Dini</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed/50 text-[#004a32] text-xs font-bold tracking-wide border border-secondary-fixed">
              <FontAwesomeIcon icon={faChildren} className="w-3.5 h-3.5 text-secondary" />
              <span>Raudhatul Athfal (TK Islam) Terpadu • Akreditasi Kemenag</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl text-[#0f172a] font-extrabold tracking-tight leading-[1.2]">
              Tumbuhkan Fitrah &amp; Keceriaan Buah Hati Bersama{" "}
              <span className="text-primary underline decoration-secondary decoration-4 underline-offset-8">
                RA Plus Miftahul Huda
              </span>
            </h1>

            <p className="text-base lg:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Lembaga pendidikan prasekolah Islam di bawah naungan Yayasan Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk. Memadukan kurikulum Merdeka PAUD Kemenag dengan penanaman adab Qur&apos;ani, pengenalan iqra&apos; tilawati, dan metode belajar bermain yang menyenangkan (*fun play-based learning*).
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1 w-full sm:w-auto">
              <Link
                href="/pendaftaran"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-primary hover:bg-primary-container text-white font-bold text-sm lg:text-base px-7 py-3.5 rounded-xl shadow-md transition-all active:scale-[0.98]"
              >
                <span>Daftar PPDB RA Sekarang</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" />
              </Link>
              <a
                href="#biaya-ra"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 font-bold text-sm lg:text-base px-6 py-3.5 rounded-xl shadow-2xs transition-all"
              >
                <FontAwesomeIcon icon={faReceipt} className="w-4 h-4 text-emerald-600" />
                <span>Lihat Rincian Biaya RA</span>
              </a>
              <a
                href="https://wa.me/6281331015036?text=Assalamu%27alaikum,%20saya%20ingin%20konsultasi%20pendaftaran%20santri%20baru%20di%20RA%20Plus%20Miftahul%20Huda"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm lg:text-base px-6 py-3.5 rounded-xl shadow-xs transition-all"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4" />
                <span>Tanya Pengelola RA (WA)</span>
              </a>
            </div>

            {/* Quick Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 pt-2 w-full">
              <div className="flex flex-col bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-lg font-extrabold text-primary">4 – 6 Th</span>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                  Usia Masuk
                </span>
              </div>
              <div className="flex flex-col bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-lg font-extrabold text-secondary">Talaqqi</span>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                  Metode Qur&apos;ani
                </span>
              </div>
              <div className="flex flex-col bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-lg font-extrabold text-amber-600">Ber-AC</span>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                  Kelas Nyaman
                </span>
              </div>
              <div className="flex flex-col bg-white p-3 rounded-xl border border-slate-200/80 shadow-2xs">
                <span className="text-lg font-extrabold text-indigo-600">Terpadu</span>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                  Kompleks Ponpes
                </span>
              </div>
            </div>
          </div>

          {/* Right Card / Visual Banner */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <div className="relative w-full max-w-lg lg:max-w-none">
              <div className="absolute -top-4 -right-4 w-72 h-72 bg-secondary-fixed/40 rounded-full blur-3xl -z-10" />
              <div className="overflow-hidden rounded-3xl shadow-xl border border-slate-200/90 bg-white">
                <div className="relative h-[340px] sm:h-[390px] w-full bg-gradient-to-br from-amber-50 via-emerald-50 to-blue-50 flex flex-col justify-between p-6">
                  {/* Card Header Stamp */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white shadow-sm border border-slate-200/80 flex items-center justify-center p-1.5">
                      <Image
                        src="/images/logo.png"
                        alt="Logo RA Miftahul Huda"
                        width={40}
                        height={40}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-xs font-bold text-secondary border border-secondary-fixed shadow-2xs">
                      Penerimaan Santri Baru TA 2025/2026
                    </span>
                  </div>

                  {/* Visual Illustration Elements */}
                  <div className="my-auto flex flex-col items-center text-center px-4">
                    <div className="w-20 h-20 rounded-full bg-white shadow-md border-4 border-secondary-fixed flex items-center justify-center text-secondary mb-3 animate-bounce">
                      <FontAwesomeIcon icon={faFaceSmile} className="w-10 h-10 text-amber-500" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900">
                      Ceria, Beradab &amp; Berprestasi
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 max-w-xs leading-relaxed">
                      Membentuk pondasi emas anak muslim sejak usia dini di lingkungan pesantren yang sejuk dan menenangkan.
                    </p>
                  </div>

                  {/* Bottom Stats Floating */}
                  <div className="bg-white/95 backdrop-blur-md p-3.5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                        <FontAwesomeIcon icon={faClock} className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 leading-tight">07.30 - 10.30 WIB</p>
                        <p className="text-[10px] text-slate-500">Senin s/d Sabtu</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                        Kuota Terbatas
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISI & MISI SECTION */}
      <section className="w-full py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center max-w-3xl mx-auto flex flex-col gap-3">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">
              Visi &amp; Komitmen Pendidikan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
              Mendidik Santri Cilik dengan Kasih Sayang &amp; Teladan
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              &ldquo;Terwujudnya Generasi Qur&apos;ani yang Cerdas, Mandiri, Berakhlakul Karimah, dan Siap Memasuki Jenjang Pendidikan Dasar dengan Percaya Diri.&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-surface border border-slate-200/80 flex flex-col gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center text-sm font-bold">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900">Fondasi Akidah &amp; Adab</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Mengenalkan cinta kepada Allah SWT dan Rasulullah SAW melalui dongeng sirah nabawiyah, hafalan doa-doa harian, serta pembiasaan adab islami.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-slate-200/80 flex flex-col gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-secondary text-white flex items-center justify-center text-sm font-bold">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900">Belajar Seru &amp; Ramah Anak</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Pembelajaran aktif berbasis sentra (*Center-Based Learning*) yang memerdekakan imajinasi anak tanpa paksaan calistung berlebih.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-surface border border-slate-200/80 flex flex-col gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center text-sm font-bold">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900">Sinergi dengan Orang Tua</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Buku penghubung harian dan forum parenting berkala untuk menyelaraskan pola asuh islami di madrasah dan di lingkungan rumah.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 6 PILAR PROGRAM KEUNGGULAN */}
      <section className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-bold text-primary uppercase tracking-widest">
                Kurikulum Unggulan RA Plus
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-1 tracking-tight">
                6 Pilar Pengembangan Karakter Santri Cilik
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Menstimulasi 6 aspek perkembangan anak usia dini: nilai agama &amp; moral, fisik motorik, kognitif, bahasa, sosial-emosional, dan seni.
              </p>
            </div>
            <Link
              href="/pendaftaran"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-primary hover:underline shrink-0"
            >
              <span>Daftarkan Buah Hati Anda</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAM_PILLARS.map((pillar, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between gap-4 group"
              >
                <div className="flex flex-col gap-3.5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center border ${pillar.bgLight} group-hover:scale-105 transition-transform`}
                  >
                    <FontAwesomeIcon icon={pillar.icon} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2">
                      {pillar.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3 text-secondary" />
                  <span>Program Inti Harian</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. KELOMPOK USIA BELAJAR */}
      <section className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-surface-container-low border-y border-surface-container">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              Kelompok Belajar
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-1 tracking-tight">
              Jenjang Kelas Sesuai Tahapan Tumbuh Kembang
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Dikelola oleh guru-guru sabar dan berijazah pendidikan anak usia dini yang memahami karakteristik unik tiap anak.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto w-full">
            {KELAS_JENJANG.map((kelas, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 border border-slate-200/90 shadow-sm flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider">
                      {kelas.usia}
                    </span>
                    <FontAwesomeIcon icon={faGraduationCap} className="w-4 h-4 text-slate-400" />
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 mt-1">
                    {kelas.level}
                  </h3>
                  <p className="text-xs font-semibold text-secondary">
                    {kelas.tagline}
                  </p>

                  <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
                    {kelas.points.map((pt, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs text-slate-600">
                        <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                          ✓
                        </span>
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    href="/pendaftaran"
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs transition-colors"
                  >
                    <span>Daftar {kelas.level.split("(")[0]}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FASILITAS & SARANA BELAJAR */}
      <section className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold text-secondary uppercase tracking-widest">
              Sarana Prasarana
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-1 tracking-tight">
              Fasilitas Nyaman &amp; Menunjang Tumbuh Kembang
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Didesain khusus dengan standar keamanan dan kenyamanan santri cilik prasekolah.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FASILITAS_RA.map((fasilitas, i) => (
              <div
                key={i}
                className="p-5 rounded-2xl bg-surface border border-slate-200/80 shadow-2xs flex flex-col gap-2 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs">
                    {i + 1}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{fasilitas.title}</h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pl-8">
                  {fasilitas.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 RINCIAN BIAYA PENDIDIKAN RA */}
      <section id="biaya-ra" className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-surface-container-low/50 border-t border-surface-container scroll-mt-20">
        <div className="max-w-5xl mx-auto flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
              <FontAwesomeIcon icon={faReceipt} className="w-3.5 h-3.5 text-emerald-600" />
              <span>Biaya Pendidikan Resmi TA 2026/2027</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
              Rincian Biaya Peserta Didik RA Plus Miftahul Huda
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
              Pendidikan prasekolah berkualitas, aman, dan nyaman di lingkungan pesantren dengan biaya terjangkau serta fasilitas formulir pendaftaran dan seragam olahraga gratis.
            </p>
          </div>

          <PsbBiayaTable showOnlyRa={true} />
        </div>
      </section>

      {/* 6. CALL TO ACTION & INFORMASI PENDAFTARAN */}
      <section className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary via-primary-container to-[#172554] text-white">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
            <FontAwesomeIcon icon={faStar} className="w-3.5 h-3.5 text-secondary-fixed" />
            <span>Penerimaan Santri Baru RA Plus Miftahul Huda</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight max-w-2xl leading-snug">
            Siapkan Fondasi Masa Depan Buah Hati dengan Pendidikan Berbasis Al-Qur&apos;an
          </h2>

          <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
            Pendaftaran dibuka setiap tahun ajaran baru. Kuota ruang kelas dibatasi agar bimbingan asatidzah berjalan intensif dan personal.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2 w-full sm:w-auto">
            <Link
              href="/pendaftaran"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white text-primary hover:bg-slate-100 font-bold text-sm px-8 py-3.5 rounded-xl shadow-lg transition-all active:scale-[0.98]"
            >
              <span>Isi Formulir Pendaftaran RA Online</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
            <a
              href="https://wa.me/6281331015036?text=Assalamu%27alaikum,%20saya%20ingin%20bertanya%20mengenai%20syarat%20dan%20biaya%20pendaftaran%20di%20RA%20Plus%20Miftahul%20Huda"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-md transition-all"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4" />
              <span>WhatsApp Kantor RA</span>
            </a>
          </div>

          <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 text-xs text-white/80">
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faLocationDot} className="w-3.5 h-3.5 text-secondary-fixed" />
              <span>Kompleks PP Miftahul Huda, Cerme, Pace, Nganjuk</span>
            </div>
            <div className="flex items-center gap-2">
              <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5 text-secondary-fixed" />
              <span>Hotline: 0813-3101-5036</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
