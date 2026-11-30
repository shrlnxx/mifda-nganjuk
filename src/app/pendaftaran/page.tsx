import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faCircleQuestion,
  faChevronDown,
  faHeadset,
  faCalendarCheck,
  faPhone,
  faReceipt,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import MultiStepForm from "@/components/pendaftaran/MultiStepForm";
import PsbHeaderBadge from "@/components/pendaftaran/PsbHeaderBadge";
import PsbSyaratCard from "@/components/pendaftaran/PsbSyaratCard";
import PsbBiayaTable from "@/components/pendaftaran/PsbBiayaTable";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pendaftaran Santri Baru (PSB) Online | Pondok Pesantren Miftahul Huda",
  description:
    "Formulir resmi pendaftaran santri baru Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk Jawa Timur TA 2025/2026 Gelombang 1.",
};

const FAQ_ITEMS = [
  {
    q: "Berapa rincian biaya pendaftaran santri baru di seluruh unit?",
    a: "1) Pondok Pesantren: Total masuk awal Rp 340.000 (Pendaftaran 50k, Syahriah bulanan 10k, Kaos 90k, 1 set Kitab 70k, dan Jasket 120k). 2) Madin & TPQ: Total masuk awal Rp 70.000 (Pendaftaran 20k sudah termasuk syahriah bulan pertama, Syahriah bulanan 10k, dan Kitab/Jilid 40k). 3) RA Plus Mifda: Formulir pendaftaran dan seragam olahraga GRATIS! Biaya masuk awal berkisar Rp 388.000 s/d Rp 569.000 (tergantung pilihan kelas TK A/TK B dan gender santri), dengan iuran rutin bulanan SPP + Majalah hanya Rp 27.000/bulan. Selain itu, seluruh unit pendidikan diwajibkan membayar iuran haflah tahunan sebesar Rp 50.000.",
  },
  {
    q: "Kapan periode pendaftaran Gelombang 1 ditutup?",
    a: "Pendaftaran Gelombang 1 dibuka mulai sekarang hingga kuota kamar asrama terpenuhi (prioritas penempatan kamar santri dan keringanan infak masuk). Disarankan mendaftar lebih awal.",
  },
  {
    q: "Apa saja berkas administrasi yang perlu disiapkan?",
    a: "Pindaian atau foto Kartu Keluarga (KK), Akta Kelahiran resmi, Pas foto santri 3x4, dan Surat Keterangan Lulus (SKL) / Ijazah terakhir jika sudah ada. Berkas fisik dapat dibawa saat ujian seleksi tatap muka.",
  },
  {
    q: "Bagaimana tahapan tes seleksi dan tes baca Al-Qur'an?",
    a: "Tes seleksi meliputi membaca Al-Qur'an (makharijul huruf & tajwid), hafalan surat pendek, tes pengetahuan dasar agama, serta wawancara komitmen santri dan wali santri. Bagi calon santri dari luar provinsi Jawa Timur, tes dapat difasilitasi daring melalui video call.",
  },
  {
    q: "Apakah santri diperkenankan membawa gadget / telepon genggam?",
    a: "Demi menjaga kekhusyukan belajar kitab turats, menghafal Al-Qur'an, dan pembiasaan adab luhur, santri dilarang membawa smartphone pribadi. Komunikasi orang tua terjadwal melalui nomor sambungan asrama dan asatidz pembina.",
  },
  {
    q: "Bagaimana cara konfirmasi setelah mengisi formulir online ini?",
    a: "Setelah menekan tombol 'Kirim Pendaftaran', sistem akan langsung menerbitkan Nomor Resi Pendaftaran resmi dan tombol otomatis untuk mengirimkan konfirmasi pendaftaran ke nomor WhatsApp panitia PSB.",
  },
];

export default function PendaftaranPage() {
  return (
    <div className="w-full flex flex-col bg-surface min-h-screen">
      {/* 1. Header Section */}
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface pt-10 pb-14 px-4 sm:px-6 lg:px-8 border-b border-surface-container">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-3">
          <PsbHeaderBadge />

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight leading-tight mt-2">
            Pendaftaran Santri Baru (PSB) Daring
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Selamat datang di gerbang pendidikan karakter dan keilmuan Islam Pondok Pesantren Miftahul Huda Nganjuk. Lengkapi formulir pendaftaran 3 langkah di bawah ini.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <a
              href="#rincian-biaya"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-xs transition-colors border border-surface-container-high shadow-2xs"
            >
              <FontAwesomeIcon icon={faReceipt} className="w-3.5 h-3.5" />
              <span>Lihat Tabel Rincian Biaya</span>
            </a>
            <a
              href="#formulir-pendaftaran"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white font-bold text-xs transition-colors shadow-2xs hover:bg-primary-container"
            >
              <span>Isi Formulir Pendaftaran</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Formulir & Informasi Biaya PSB */}
      <section id="formulir-pendaftaran" className="w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <MultiStepForm />
          <PsbBiayaTable />
          <PsbSyaratCard />
        </div>
      </section>

      {/* 3. Visual Facilities Teaser */}
      <section className="w-full py-10 px-4 sm:px-6 lg:px-8 bg-surface-container-low/60">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="relative h-44 rounded-2xl overflow-hidden shadow-xs border border-surface-container group">
            <Image
              src="/images/santri-ngaji.png"
              alt="Halaqah Tahfidz & Pengajian Kitab"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex items-end p-4">
              <span className="text-white text-xs sm:text-sm font-bold">
                Program Halaqah & Tahfidz
              </span>
            </div>
          </div>

          <div className="relative h-44 rounded-2xl overflow-hidden shadow-xs border border-surface-container group">
            <Image
              src="/images/gedung-madin.jpg"
              alt="Gedung Madrasah Diniyah Sabilil Muttaqin"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex items-end p-4">
              <span className="text-white text-xs sm:text-sm font-bold">
                Fasilitas Gedung Representatif
              </span>
            </div>
          </div>

          <div className="relative h-44 rounded-2xl overflow-hidden shadow-xs border border-surface-container group">
            <Image
              src="/images/haflah-ppmh.jpg"
              alt="Wisuda & Haflah Santri Miftahul Huda"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex items-end p-4">
              <span className="text-white text-xs sm:text-sm font-bold">
                Kekeluargaan & Asri Nganjuk
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pusat Bantuan & Accordion FAQ */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          <div className="text-center flex flex-col items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider">
              <FontAwesomeIcon icon={faCircleQuestion} className="w-3.5 h-3.5" />
              <span>Pusat Bantuan Calon Santri</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
            <p className="text-slate-600 max-w-xl text-xs sm:text-sm leading-relaxed">
              Informasi lengkap seputar alur pendaftaran, persyaratan berkas, dan ketentuan asrama.
            </p>
          </div>

          <div className="space-y-3.5">
            {FAQ_ITEMS.map((faq, idx) => (
              <details
                key={idx}
                className="group bg-surface-container-lowest rounded-2xl p-5 sm:p-6 shadow-xs border border-surface-container transition-all open:ring-2 open:ring-primary/20 open:shadow-md"
              >
                <summary className="flex items-center justify-between cursor-pointer list-none select-none text-sm sm:text-base font-bold text-slate-900 gap-4">
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-lg bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs shrink-0">
                      {idx + 1}
                    </span>
                    <span>{faq.q}</span>
                  </span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className="w-3.5 h-3.5 text-slate-400 group-open:rotate-180 transition-transform duration-200 shrink-0"
                  />
                </summary>
                <div className="mt-3.5 pt-3 text-slate-600 text-xs sm:text-sm leading-relaxed pl-10 border-t border-surface-container">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </div>

          {/* Hotline Box */}
          <div className="bg-primary text-white rounded-3xl p-6 sm:p-8 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6 mt-4">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faHeadset} className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  Masih Butuh Bantuan Pendaftaran?
                </h4>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                  Panitia PSB Pondok Pesantren Miftahul Huda siap memandu Anda melalui WhatsApp.
                </p>
              </div>
            </div>
            <a
              href="https://wa.me/6281331015036?text=Assalamu'alaikum%20Panitia%20PSB%20Pondok%20Pesantren%20Miftahul%20Huda,%20mohon%20informasi%20pendaftaran"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-white text-primary font-bold text-xs sm:text-sm hover:bg-surface-container-low transition-all shrink-0 shadow-md"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4 text-secondary" />
              <span>Hubungi Hotline Panitia</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
