"use client";

import React, { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faPrint,
  faArrowRight,
  faShieldHalved,
  faClock,
  faHouse,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { getStoredPsbSettings } from "@/lib/data/psbSettings";

function SuksesContent() {
  const searchParams = useSearchParams();
  const resiParam = searchParams.get("resi") || "MH-2026-0842";
  const [hotline, setHotline] = useState("081331015036");

  const [data, setData] = useState<{
    nomor_resi: string;
    nama_lengkap: string;
    jenjang: string;
    wa_wali: string;
    tanggal_daftar: string;
    asal_sekolah: string;
    hubungan_wali: string;
    nama_wali: string;
  }>({
    nomor_resi: resiParam,
    nama_lengkap: "Calon Santri Baru",
    jenjang: "Madrasah Diniyah Salafiyah",
    wa_wali: "0813-3101-5036",
    tanggal_daftar: "",
    asal_sekolah: "-",
    hubungan_wali: "Wali",
    nama_wali: "-",
  });

  useEffect(() => {
    try {
      const psb = getStoredPsbSettings();
      if (psb.hotlineWa) {
        setHotline(psb.hotlineWa);
      }
      const clientDate = new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      const saved = localStorage.getItem("mifda_psb_resi");
      if (saved) {
        const parsed = JSON.parse(saved);
        setData((prev) => ({
          ...prev,
          ...parsed,
          nomor_resi: parsed.nomor_resi || resiParam,
          tanggal_daftar: parsed.tanggal_daftar || clientDate,
        }));
      } else {
        setData((prev) => ({
          ...prev,
          tanggal_daftar: clientDate,
        }));
      }
    } catch {
      // ignore
    }
  }, [resiParam]);

  const jenjangLabels: Record<string, string> = {
    pondok: "Pondok Pesantren (Santri Mukim & Asrama Salafiyah)",
    mts: "Madrasah Diniyah Salafiyah (Pengajian Kitab Kuning)",
    tahfidz: "Tahfidzul Qur'an Intensif 30 Juz Bersanad",
    madin: "Madin & TPQ (Non-Asrama)",
    ma: "Madrasah Aliyah (MA) Plus Keterampilan & Sains",
    ra: "RA Plus Miftahul Huda (Pendidikan Anak Usia Dini)",
  };

  const jenjangDisplay = jenjangLabels[data.jenjang] || data.jenjang;

  // Pre-filled WhatsApp message
  const waText = encodeURIComponent(
    `Assalamu'alaikum Panitia PSB Pondok Pesantren Miftahul Huda Nganjuk,\n\n` +
      `Saya telah berhasil mengisi formulir pendaftaran santri baru secara online dengan data:\n` +
      `• No. Resi: ${data.nomor_resi}\n` +
      `• Nama Santri: ${data.nama_lengkap}\n` +
      `• Pilihan Jenjang: ${jenjangDisplay}\n` +
      `• Nama Wali: ${data.nama_wali}\n` +
      `• No. WA Wali: ${data.wa_wali}\n\n` +
      `Mohon informasi verifikasi berkas dan tahapan seleksi selanjutnya. Terima kasih.\n` +
      `Wassalamu'alaikum Wr. Wb.`
  );

  const cleanHotline = hotline.replace(/^0/, "");
  const waLink = `https://wa.me/62${cleanHotline}?text=${waText}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-8">
      {/* Header Banner */}
      <div className="text-center flex flex-col items-center gap-3">
        <div className="w-16 h-16 rounded-full bg-secondary text-white flex items-center justify-center shadow-lg ring-8 ring-secondary-fixed/40 animate-in zoom-in duration-300">
          <FontAwesomeIcon icon={faCircleCheck} className="w-9 h-9" />
        </div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-fixed text-[#004a32] font-bold text-xs uppercase tracking-wider mt-2">
          <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
          <span>Formulir Berhasil Diterima</span>
        </div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] tracking-tight">
          Pendaftaran Berhasil Dikirim!
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
          Alhamdulillah, data calon santri baru Pondok Pesantren Miftahul Huda telah tercatat dalam sistem pendaftaran Gelombang 1.
        </p>
      </div>

      {/* Official Receipt Card (Printable) */}
      <div
        id="bukti-pendaftaran"
        className="bg-surface-container-lowest rounded-3xl p-6 sm:p-10 border border-surface-container shadow-xl flex flex-col gap-6 relative overflow-hidden"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-surface-container">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
              Bukti Pendaftaran Santri Baru (PSB)
            </span>
            <span className="text-2xl sm:text-3xl font-extrabold text-primary font-mono tracking-tight mt-0.5 block">
              {data.nomor_resi}
            </span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold self-start sm:self-auto">
            <FontAwesomeIcon icon={faClock} className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Menunggu Verifikasi Berkas</span>
          </div>
        </div>

        {/* Data Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">
              Nama Calon Santri
            </span>
            <span className="font-bold text-slate-900 text-base">
              {data.nama_lengkap}
            </span>
          </div>

          <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">
              Program / Jenjang
            </span>
            <span className="font-bold text-primary text-base">
              {jenjangDisplay}
            </span>
          </div>

          <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">
              Nama Orang Tua / Wali
            </span>
            <span className="font-bold text-slate-900">
              {data.nama_wali} ({data.hubungan_wali})
            </span>
          </div>

          <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">
              WhatsApp Wali
            </span>
            <span className="font-mono font-bold text-slate-900">
              {data.wa_wali}
            </span>
          </div>

          <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1 sm:col-span-2">
            <span className="text-[11px] font-semibold text-slate-400 uppercase">
              Waktu Pendaftaran
            </span>
            <span className="font-medium text-slate-800">
              {data.tanggal_daftar}
            </span>
          </div>
        </div>

        {/* Action Handoff Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-secondary text-white font-bold text-sm shadow-md hover:bg-secondary/90 hover:shadow-lg transition-all active:scale-[0.98]"
          >
            <FontAwesomeIcon icon={faWhatsapp} className="w-5 h-5" />
            <span>Konfirmasi ke WhatsApp Admin Sekarang</span>
          </a>

          <button
            onClick={handlePrint}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-surface-container hover:bg-surface-container-high text-primary font-bold text-sm transition-all cursor-pointer"
          >
            <FontAwesomeIcon icon={faPrint} className="w-4 h-4" />
            <span>Cetak Resi</span>
          </button>
        </div>
      </div>

      {/* Tahapan Selanjutnya */}
      <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 border border-surface-container shadow-xs flex flex-col gap-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4 text-primary" />
          <span>Panduan Tahapan Selanjutnya Calon Santri:</span>
        </h3>
        <div className="space-y-3 text-xs sm:text-sm text-slate-600">
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              1
            </span>
            <p>
              <strong>Kirim Konfirmasi WhatsApp:</strong> Klik tombol hijau di atas untuk mengirimkan Nomor Resi Anda ke panitia agar berkas diverifikasi prioritas.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              2
            </span>
            <p>
              <strong>Verifikasi & Jadwal Tes:</strong> Panitia akan menghubungi Anda maksimal 1x24 jam untuk menentukan jadwal tes baca Al-Qur&apos;an dan wawancara.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full bg-primary-fixed text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
              3
            </span>
            <p>
              <strong>Penempatan Asrama:</strong> Setelah dinyatakan lulus seleksi, santri akan memperoleh penempatan kamar asrama dan pembagian seragam ma&apos;had.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-surface-container flex items-center justify-between text-xs">
          <Link
            href="/"
            className="text-primary font-bold hover:underline inline-flex items-center gap-1.5"
          >
            <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
            <span>Kembali ke Halaman Beranda</span>
          </Link>
          <span className="text-slate-400">Pondok Pesantren Miftahul Huda Nganjuk</span>
        </div>
      </div>
    </div>
  );
}

export default function PendaftaranSuksesPage() {
  return (
    <div className="w-full flex flex-col bg-surface min-h-screen py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <Suspense
        fallback={
          <div className="max-w-md mx-auto text-center py-20 text-slate-500 text-sm">
            Memuat data tanda bukti pendaftaran...
          </div>
        }
      >
        <SuksesContent />
      </Suspense>
    </div>
  );
}
