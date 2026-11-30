"use client";

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReceipt,
  faMosque,
  faBookOpen,
  faShirt,
  faCircleInfo,
  faCircleCheck,
  faCheck,
  faCoins,
  faGraduationCap,
  faBuildingColumns,
  faCalendarCheck,
  faAnglesRight,
  faChildren,
  faGift,
  faMars,
  faVenus,
  faSchool,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

interface BiayaItem {
  no: number;
  komponen: string;
  keterangan: string;
  nominal: number;
  nominalLabel: string;
}

const BIAYA_PONDOK: BiayaItem[] = [
  {
    no: 1,
    komponen: "Pendaftaran Pondok",
    keterangan: "Biaya registrasi & administrasi pendaftaran santri baru asrama",
    nominal: 50000,
    nominalLabel: "Rp 50.000",
  },
  {
    no: 2,
    komponen: "Syahriah Bulanan",
    keterangan: "Iuran operasional bulanan santri mukim di asrama",
    nominal: 10000,
    nominalLabel: "Rp 10.000",
  },
  {
    no: 3,
    komponen: "T-Shirt Pondok",
    keterangan: "Kaos resmi identitas santri Miftahul Huda",
    nominal: 90000,
    nominalLabel: "Rp 90.000",
  },
  {
    no: 4,
    komponen: "1 Set Kitab",
    keterangan: "Paket lengkap kitab kurikulum pengajian santri",
    nominal: 70000,
    nominalLabel: "Rp 70.000",
  },
  {
    no: 5,
    komponen: "Jasket (Jas Jaket Santri)",
    keterangan: "Jas jaket almamater resmi santri Miftahul Huda",
    nominal: 120000,
    nominalLabel: "Rp 120.000",
  },
];

const BIAYA_MADIN_TPQ: BiayaItem[] = [
  {
    no: 1,
    komponen: "Pendaftaran",
    keterangan: "Registrasi santri baru (sudah termasuk syahriah bulan pertama)",
    nominal: 20000,
    nominalLabel: "Rp 20.000",
  },
  {
    no: 2,
    komponen: "Syahriah Bulanan",
    keterangan: "Iuran syahriah pendidikan bulanan santri Madin & TPQ",
    nominal: 10000,
    nominalLabel: "Rp 10.000",
  },
  {
    no: 3,
    komponen: "1 Set Kitab & Jilid",
    keterangan: "Buku panduan jilid Al-Qur'an dan kitab pegangan dasar",
    nominal: 40000,
    nominalLabel: "Rp 40.000",
  },
];

interface PsbBiayaTableProps {
  defaultTab?: "semua" | "pondok" | "madin" | "ra";
  showOnlyRa?: boolean;
}

export default function PsbBiayaTable({
  defaultTab = "semua",
  showOnlyRa = false,
}: PsbBiayaTableProps) {
  const [activeTab, setActiveTab] = useState<"semua" | "pondok" | "madin" | "ra">(
    showOnlyRa ? "ra" : defaultTab
  );

  // Filter interaktif simulasi RA
  const [raJenjang, setRaJenjang] = useState<"tkA" | "tkB">("tkA");
  const [raGender, setRaGender] = useState<"L" | "P">("L");

  const totalPondok = BIAYA_PONDOK.reduce((acc, curr) => acc + curr.nominal, 0);
  const totalMadin = BIAYA_MADIN_TPQ.reduce((acc, curr) => acc + curr.nominal, 0);

  // Perhitungan dinamis biaya RA
  const raSeragamNominal = raGender === "L" ? 260000 : 310000;
  const raKbmNominal = raJenjang === "tkA" ? 259000 : 128000;
  const raTotalMasukAwal = raSeragamNominal + raKbmNominal; // Formulir & Seragam Olahraga Gratis (0)
  const raTotalBulanan = 20000 + 7000; // SPP 20k + Majalah 7k

  return (
    <section id="rincian-biaya" className="w-full flex flex-col gap-6 scroll-mt-24">
      {/* Title & Filter Tabs (disembunyikan jika showOnlyRa = true) */}
      {!showOnlyRa && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-surface-container-low via-surface-container-lowest to-surface-container-low border border-surface-container shadow-xs">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faReceipt} className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary-fixed text-primary text-[10px] font-bold uppercase tracking-wider mb-1">
                <FontAwesomeIcon icon={faCoins} className="w-3 h-3" />
                <span>Transparansi Biaya Pendidikan</span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                Daftar Biaya Pendaftaran Santri Baru
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Rincian resmi biaya awal masuk santri baru Pondok Pesantren, Madin & TPQ, serta RA Plus Mifda.
              </p>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="inline-flex flex-wrap p-1 rounded-xl bg-surface-container border border-surface-container-high self-start sm:self-auto shrink-0 text-xs font-semibold gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("semua")}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "semua"
                  ? "bg-white text-primary shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Semua Unit
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("pondok")}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "pondok"
                  ? "bg-white text-primary shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Pondok Pesantren
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("madin")}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "madin"
                  ? "bg-white text-primary shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
                }`}
            >
              Madin & TPQ
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("ra")}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === "ra"
                  ? "bg-white text-emerald-700 shadow-xs font-bold"
                  : "text-slate-600 hover:text-slate-900"
                }`}
            >
              RA Plus Mifda
            </button>
          </div>
        </div>
      )}

      {/* Grid of Tables */}
      <div className="flex flex-col gap-6">
        {/* ROW 1: PONDOK PESANTREN & MADIN TPQ (jika tab semua, pondok, atau madin) */}
        {!showOnlyRa && (activeTab === "semua" || activeTab === "pondok" || activeTab === "madin") && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* TABEL 1: PONDOK PESANTREN */}
            {(activeTab === "semua" || activeTab === "pondok") && (
              <div
                className={`flex flex-col bg-surface-container-lowest rounded-2xl border border-surface-container shadow-xs overflow-hidden transition-all duration-300 ${activeTab === "pondok" ? "lg:col-span-2 max-w-3xl mx-auto w-full" : ""
                  }`}
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-primary/10 via-primary/5 to-transparent px-5 py-4 border-b border-surface-container flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                      <FontAwesomeIcon icon={faBuildingColumns} className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        Pondok Pesantren
                      </h4>
                      <span className="text-[11px] text-slate-500">Santri Mukim & Asrama Salafiyah</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-bold border border-primary/20">
                    5 Komponen
                  </span>
                </div>

                {/* Table Container */}
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-surface-container-low/80 text-slate-700 font-bold border-b border-surface-container">
                        <th className="py-2.5 px-4 w-12 text-center">No</th>
                        <th className="py-2.5 px-4">Komponen Biaya</th>
                        <th className="py-2.5 px-4 text-right">Nominal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container">
                      {BIAYA_PONDOK.map((item) => (
                        <tr
                          key={item.no}
                          className="hover:bg-surface-container-low/50 transition-colors"
                        >
                          <td className="py-3 px-4 text-center font-bold text-slate-400">
                            {item.no}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900">{item.komponen}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{item.keterangan}</div>
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-slate-800 whitespace-nowrap">
                            {item.nominalLabel}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-primary-fixed/40 border-t-2 border-primary/30">
                        <td
                          colSpan={2}
                          className="py-3.5 px-4 font-extrabold text-slate-900 text-xs sm:text-sm uppercase tracking-wider"
                        >
                          Grand Total Biaya Pondok
                        </td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-primary text-sm sm:text-base whitespace-nowrap">
                          Rp {totalPondok.toLocaleString("id-ID")} (340k)
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Footer Summary Tag */}
                <div className="p-4 bg-slate-50/70 border-t border-surface-container flex items-center justify-between text-xs text-slate-600">
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <FontAwesomeIcon icon={faCheck} className="text-secondary w-3.5 h-3.5" />
                    <span>Termasuk T-Shirt, Kitab & Jasket Resmi</span>
                  </span>
                  <span className="font-bold text-slate-800 text-[11px]">Total: 340k</span>
                </div>
              </div>
            )}

            {/* TABEL 2: MADIN & TPQ */}
            {(activeTab === "semua" || activeTab === "madin") && (
              <div
                className={`flex flex-col bg-surface-container-lowest rounded-2xl border border-surface-container shadow-xs overflow-hidden transition-all duration-300 ${activeTab === "madin" ? "lg:col-span-2 max-w-3xl mx-auto w-full" : ""
                  }`}
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-secondary/15 via-secondary/5 to-transparent px-5 py-4 border-b border-surface-container flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-secondary text-white flex items-center justify-center shrink-0">
                      <FontAwesomeIcon icon={faBookOpen} className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-slate-900">
                        Madin & TPQ
                      </h4>
                      <span className="text-[11px] text-slate-500">
                        Madrasah Diniyah & Taman Pendidikan Al-Qur&apos;an
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-secondary/10 text-secondary text-[11px] font-bold border border-secondary/20">
                    3 Komponen
                  </span>
                </div>

                {/* Table Container */}
                <div className="w-full overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-surface-container-low/80 text-slate-700 font-bold border-b border-surface-container">
                        <th className="py-2.5 px-4 w-12 text-center">No</th>
                        <th className="py-2.5 px-4">Komponen Biaya</th>
                        <th className="py-2.5 px-4 text-right">Nominal</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container">
                      {BIAYA_MADIN_TPQ.map((item) => (
                        <tr
                          key={item.no}
                          className="hover:bg-surface-container-low/50 transition-colors"
                        >
                          <td className="py-3 px-4 text-center font-bold text-slate-400">
                            {item.no}
                          </td>
                          <td className="py-3 px-4">
                            <div className="font-bold text-slate-900">{item.komponen}</div>
                            <div className="text-[11px] text-slate-500 mt-0.5">{item.keterangan}</div>
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-slate-800 whitespace-nowrap">
                            {item.nominalLabel}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-secondary-fixed/40 border-t-2 border-secondary/30">
                        <td
                          colSpan={2}
                          className="py-3.5 px-4 font-extrabold text-slate-900 text-xs sm:text-sm uppercase tracking-wider"
                        >
                          Grand Total Biaya Madin & TPQ
                        </td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-secondary text-sm sm:text-base whitespace-nowrap">
                          Rp {totalMadin.toLocaleString("id-ID")} (70k)
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>

                {/* Footer Summary Tag */}
                <div className="p-4 bg-slate-50/70 border-t border-surface-container flex items-center justify-between text-xs text-slate-600">
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <FontAwesomeIcon icon={faCheck} className="text-secondary w-3.5 h-3.5" />
                    <span>Pendaftaran sudah termasuk syahriah bulan pertama</span>
                  </span>
                  <span className="font-bold text-slate-800 text-[11px]">Total: 70k</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TABEL 3: RA PLUS MIFTAHUL HUDA (TA 2026/2027) */}
        {(showOnlyRa || activeTab === "semua" || activeTab === "ra") && (
          <div className="flex flex-col bg-surface-container-lowest rounded-2xl border border-surface-container shadow-xs overflow-hidden transition-all duration-300">
            {/* Card Header */}
            <div className="bg-gradient-to-r from-emerald-600/15 via-teal-500/10 to-transparent px-5 py-4 border-b border-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                  <FontAwesomeIcon icon={faChildren} className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-base sm:text-lg font-bold text-slate-900">
                      RA Plus Miftahul Huda
                    </h4>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase">
                      TA 2026/2027
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">
                    Pendidikan Anak Usia Dini &amp; TK Islam Unggulan (Kelompok A &amp; Kelompok B)
                  </span>
                </div>
              </div>

              {/* Promo Badges */}
              <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 shadow-2xs">
                  <FontAwesomeIcon icon={faGift} className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Formulir &amp; Seragam Olahraga GRATIS</span>
                </span>
              </div>
            </div>

            {/* Interactive Calculator Bar for Parents */}
            <div className="p-4 sm:p-5 bg-gradient-to-b from-surface-container-low/70 to-surface-container-low/30 border-b border-surface-container flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faSchool} className="text-primary w-3.5 h-3.5" />
                  <span>Simulasi Biaya Masuk Siswa:</span>
                </span>
                <span className="text-[11px] text-slate-500">
                  Pilih kelompok kelas &amp; jenis kelamin calon peserta didik untuk melihat rincian akurat.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {/* Pilihan Jenjang Kelas */}
                <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 text-xs font-semibold shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setRaJenjang("tkA")}
                    className={`px-3 py-1.5 rounded-lg transition-all ${raJenjang === "tkA"
                        ? "bg-emerald-600 text-white font-bold shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    TK A (Kelas Kecil)
                  </button>
                  <button
                    type="button"
                    onClick={() => setRaJenjang("tkB")}
                    className={`px-3 py-1.5 rounded-lg transition-all ${raJenjang === "tkB"
                        ? "bg-emerald-600 text-white font-bold shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    TK B (Kelas Besar)
                  </button>
                </div>

                {/* Pilihan Gender */}
                <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 text-xs font-semibold shadow-2xs">
                  <button
                    type="button"
                    onClick={() => setRaGender("L")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${raGender === "L"
                        ? "bg-blue-600 text-white font-bold shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    <FontAwesomeIcon icon={faMars} className="w-3 h-3" />
                    <span>Laki-laki</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRaGender("P")}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${raGender === "P"
                        ? "bg-pink-600 text-white font-bold shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    <FontAwesomeIcon icon={faVenus} className="w-3 h-3" />
                    <span>Perempuan</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Detail Tables Container (Awal vs Bulanan) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:divide-x divide-surface-container">
              {/* Bagian A: Biaya Masuk Awal (7 Kolom di Desktop) */}
              <div className="lg:col-span-7 flex flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-container">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-emerald-100 text-emerald-800 flex items-center justify-center text-[10px] font-black">
                        A
                      </span>
                      <span>Biaya Masuk (Dibayar 1 Kali di Awal)</span>
                    </span>
                    <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                      {raJenjang === "tkA" ? "Kelompok A" : "Kelompok B"} •{" "}
                      {raGender === "L" ? "Laki-laki" : "Perempuan"}
                    </span>
                  </div>

                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="text-slate-500 font-bold border-b border-surface-container text-[11px]">
                          <th className="py-2 px-3 w-10 text-center">No</th>
                          <th className="py-2 px-3">Komponen Biaya</th>
                          <th className="py-2 px-3 text-right">Nominal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-container">
                        {/* 1. Formulir */}
                        <tr className="hover:bg-surface-container-low/50">
                          <td className="py-2.5 px-3 text-center text-slate-400 font-bold">1</td>
                          <td className="py-2.5 px-3">
                            <span className="font-bold text-slate-900">Formulir &amp; Pendaftaran</span>
                            <span className="block text-[11px] text-slate-500">Registrasi peserta didik baru</span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-extrabold text-emerald-700">
                            GRATIS (Rp 0)
                          </td>
                        </tr>

                        {/* 2. Seragam Olahraga */}
                        <tr className="hover:bg-surface-container-low/50">
                          <td className="py-2.5 px-3 text-center text-slate-400 font-bold">2</td>
                          <td className="py-2.5 px-3">
                            <span className="font-bold text-slate-900">Seragam Olahraga</span>
                            <span className="block text-[11px] text-slate-500">Kaos &amp; celana olahraga sekolah</span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-extrabold text-emerald-700">
                            GRATIS (Rp 0)
                          </td>
                        </tr>

                        {/* 3. Seragam dan Atribut */}
                        <tr className="hover:bg-surface-container-low/50">
                          <td className="py-2.5 px-3 text-center text-slate-400 font-bold">3</td>
                          <td className="py-2.5 px-3">
                            <span className="font-bold text-slate-900">
                              Seragam Khas &amp; Batik ({raGender === "L" ? "Laki-laki" : "Perempuan"})
                            </span>
                            <span className="block text-[11px] text-slate-500">
                              {raGender === "L"
                                ? "Khas (Rp 130.000) + Batik (Rp 130.000)"
                                : "Khas (Rp 155.000) + Batik (Rp 155.000)"}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-slate-800 whitespace-nowrap">
                            Rp {raSeragamNominal.toLocaleString("id-ID")}
                          </td>
                        </tr>

                        {/* 4. Kebutuhan KBM */}
                        <tr className="hover:bg-surface-container-low/50">
                          <td className="py-2.5 px-3 text-center text-slate-400 font-bold">4</td>
                          <td className="py-2.5 px-3">
                            <span className="font-bold text-slate-900">
                              Paket Kebutuhan KBM ({raJenjang === "tkA" ? "TK A" : "TK B"})
                            </span>
                            <div className="mt-1 text-[11px] text-slate-500 space-y-0.5">
                              <div>• Buku penunjang &amp; buku akbar dari IGRA</div>
                              <div>• Buku baca sekolah &amp; iqra&apos; tilawati</div>
                              <div>• Buku prestasi, buku tabungan &amp; PHBN/PHBI</div>
                              <div>• Raport resmi &amp; pas foto santri</div>
                            </div>
                          </td>
                          <td className="py-2.5 px-3 text-right font-bold text-slate-800 whitespace-nowrap align-top pt-3">
                            Rp {raKbmNominal.toLocaleString("id-ID")}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Subtotal Biaya Masuk Awal */}
                <div className="mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-emerald-800 uppercase font-bold tracking-wider block">
                      Total Biaya Masuk Awal (1 Kali Bayar)
                    </span>
                    <span className="text-xs text-slate-600">
                      {raJenjang === "tkA" ? "TK A" : "TK B"} ({raGender === "L" ? "Laki-laki" : "Perempuan"})
                    </span>
                  </div>
                  <span className="text-base sm:text-lg font-black text-emerald-800 whitespace-nowrap">
                    Rp {raTotalMasukAwal.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>

              {/* Bagian B: Biaya Rutin Bulanan (5 Kolom di Desktop) */}
              <div className="lg:col-span-5 flex flex-col justify-between p-4 sm:p-5 bg-surface-container-low/40">
                <div>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-surface-container">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-md bg-blue-100 text-blue-800 flex items-center justify-center text-[10px] font-black">
                        B
                      </span>
                      <span>Biaya Rutin Bulanan</span>
                    </span>
                    <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                      TK A &amp; TK B
                    </span>
                  </div>

                  <div className="w-full overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="text-slate-500 font-bold border-b border-surface-container text-[11px]">
                          <th className="py-2 px-3 w-10 text-center">No</th>
                          <th className="py-2 px-3">Keterangan</th>
                          <th className="py-2 px-3 text-right">Nominal</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-surface-container">
                        <tr className="hover:bg-surface-container-low/50">
                          <td className="py-3 px-3 text-center text-slate-400 font-bold">1</td>
                          <td className="py-3 px-3">
                            <span className="font-bold text-slate-900">SPP Bulanan</span>
                            <span className="block text-[11px] text-slate-500">Iuran pendidikan bulanan</span>
                          </td>
                          <td className="py-3 px-3 text-right font-bold text-slate-800 whitespace-nowrap">
                            Rp 20.000 <span className="text-[10px] text-slate-500 font-normal">/bln</span>
                          </td>
                        </tr>
                        <tr className="hover:bg-surface-container-low/50">
                          <td className="py-3 px-3 text-center text-slate-400 font-bold">2</td>
                          <td className="py-3 px-3">
                            <span className="font-bold text-slate-900">Majalah Edukatif</span>
                            <span className="block text-[11px] text-slate-500">Bahan kreasi &amp; aktivitas anak</span>
                          </td>
                          <td className="py-3 px-3 text-right font-bold text-slate-800 whitespace-nowrap">
                            Rp 7.000 <span className="text-[10px] text-slate-500 font-normal">/bln</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Summary Bulanan */}
                  <div className="mt-4 p-3.5 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-blue-800 uppercase font-bold tracking-wider block">
                        Total Biaya Rutin Bulanan
                      </span>
                      <span className="text-xs text-slate-600">SPP (20k) + Majalah (7k)</span>
                    </div>
                    <span className="text-base sm:text-lg font-black text-blue-800 whitespace-nowrap">
                      Rp 27.000 <span className="text-xs font-semibold text-slate-600">/bln</span>
                    </span>
                  </div>
                </div>

                {/* Perbandingan Ringkas Card */}
                <div className="mt-4 p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 flex flex-col gap-1.5">
                  <span className="font-bold text-slate-800 text-[11px]">
                    Ringkasan Berdasarkan Simulasi:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-[11px]">
                    <div className="p-2 rounded-lg bg-slate-50">
                      <span className="text-slate-400 block text-[10px]">Awal Masuk:</span>
                      <span className="font-bold text-slate-900">
                        Rp {raTotalMasukAwal.toLocaleString("id-ID")}
                      </span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50">
                      <span className="text-slate-400 block text-[10px]">Iuran Rutin:</span>
                      <span className="font-bold text-slate-900">Rp 27.000 / bln</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Summary Tag */}
            <div className="p-4 bg-slate-50/70 border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
              <span className="flex items-center gap-1.5 text-[11px]">
                <FontAwesomeIcon icon={faCheck} className="text-emerald-600 w-3.5 h-3.5 shrink-0" />
                <span>
                  Formulir pendaftaran dan seragam olahraga tidak dipungut biaya (GRATIS) untuk santri baru RA.
                </span>
              </span>
              <a
                href="https://wa.me/6281331015036?text=Assalamu'alaikum%20Kantor%20RA%20Plus%20Miftahul%20Huda,%20saya%20ingin%20konsultasi%20mengenai%20pendaftaran%20peserta%20didik%20baru%20RA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 hover:text-emerald-800 transition-colors shrink-0"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="w-3.5 h-3.5" />
                <span>Tanya Petugas RA via WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* NB / CATATAN PENTING: IURAN HAFLAH TAHUNAN */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-surface-container-low border-2 border-amber-400/40 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
            <FontAwesomeIcon icon={faCircleInfo} className="w-5 h-5" />
          </div>

          <div className="flex-1 flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider">
                Catatan Penting (NB)
              </span>
              <h4 className="text-sm sm:text-base font-extrabold text-slate-900">
                Iuran Haflah Tahunan Unit Pendidikan
              </h4>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              Setiap Unit Pendidikan (
              <span className="font-bold text-slate-900">Pondok Pesantren</span>,{" "}
              <span className="font-bold text-slate-900">Madin & TPQ</span>, serta{" "}
              <span className="font-bold text-slate-900">RA Plus Mifda</span>) diwajibkan membayar
              iuran haflah tahunan sebesar{" "}
              <span className="inline-block px-2 py-0.5 rounded-md bg-amber-200/80 text-amber-900 font-extrabold text-xs sm:text-sm border border-amber-300">
                Rp 50.000
              </span>{" "}
              di luar rincian biaya pendaftaran di atas.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2 pt-2 border-t border-amber-200/60">
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                <span className="font-semibold">Pondok Pesantren</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                <span className="font-semibold">Madin & TPQ</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-700">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                <span className="font-semibold">RA Plus Mifda</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Help / Consultation Callout */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-surface-container-low border border-surface-container text-xs">
        <div className="flex items-center gap-2.5 text-slate-600">
          <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-secondary shrink-0" />
          <span>
            Ada pertanyaan terkait keringanan infak, seragam tambahan, atau prosedur pendaftaran?
          </span>
        </div>
        <a
          href="https://wa.me/6281331015036?text=Assalamu'alaikum%20Panitia%20PSB%20Pondok%20Pesantren%20Miftahul%20Huda,%20saya%20ingin%20konsultasi%20mengenai%20rincian%20biaya%20pendaftaran"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-bold text-secondary hover:text-secondary-container transition-colors shrink-0"
        >
          <FontAwesomeIcon icon={faWhatsapp} className="w-3.5 h-3.5" />
          <span>Konsultasi Biaya via WhatsApp</span>
          <FontAwesomeIcon icon={faAnglesRight} className="w-2.5 h-2.5" />
        </a>
      </div>
    </section>
  );
}
