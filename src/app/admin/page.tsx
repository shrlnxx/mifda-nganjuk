"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faTriangleExclamation,
  faFileLines,
  faBullhorn,
  faCheck,
  faFloppyDisk,
  faArrowRight,
  faCircleCheck,
  faArrowTrendUp,
  faImages,
  faPlus,
  faCamera,
  faXmark,
  faUpload,
  faLink,
  faArrowUpRightFromSquare,
  faSliders,
  faCalendarCheck,
} from "@fortawesome/free-solid-svg-icons";
import {
  getStoredGalleryItems,
  saveStoredGalleryItems,
  GALERI_CATEGORIES,
} from "@/lib/data/gallery";
import {
  getStoredPsbSettings,
  DEFAULT_PSB_SETTINGS,
} from "@/lib/data/psbSettings";
import {
  getStoredPendaftarList,
  PendaftarItem,
} from "@/lib/data/pendaftar";
import { GaleriFoto, GaleriKategori, PsbSettings } from "@/types";

export default function AdminDashboardPage() {
  const [bannerText, setBannerText] = useState(
    "Pendaftaran Santri Baru (PSB) TA 2025/2026 Gelombang 1 Telah Dibuka! Kuota Terbatas."
  );
  const [bannerActive, setBannerActive] = useState(true);
  const [saveBannerSuccess, setSaveBannerSuccess] = useState(false);

  // PSB System State
  const [psbSettings, setPsbSettings] = useState<PsbSettings>(DEFAULT_PSB_SETTINGS);
  const [pendaftarList, setPendaftarList] = useState<PendaftarItem[]>([]);

  // Gallery state for quick view & quick add
  const [galleryItems, setGalleryItems] = useState<GaleriFoto[]>([]);
  const [showAddPhotoModal, setShowAddPhotoModal] = useState(false);
  const [photoTitle, setPhotoTitle] = useState("");
  const [photoCategory, setPhotoCategory] = useState<GaleriKategori>("fasilitas");
  const [photoImageSrc, setPhotoImageSrc] = useState("/images/gedung-madin.jpg");
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoFileName, setPhotoFileName] = useState("");
  const [photoUploadMode, setPhotoUploadMode] = useState<"file" | "url" | "preset">("file");
  const [photoSuccessMsg, setPhotoSuccessMsg] = useState(false);

  const photoFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setGalleryItems(getStoredGalleryItems());
    setPsbSettings(getStoredPsbSettings());
    setPendaftarList(getStoredPendaftarList());

    const handleUpdate = () => {
      setGalleryItems(getStoredGalleryItems());
    };
    const handlePsbUpdate = () => {
      setPsbSettings(getStoredPsbSettings());
    };
    const handlePendaftarUpdate = () => {
      setPendaftarList(getStoredPendaftarList());
    };

    window.addEventListener("mifda_gallery_updated", handleUpdate);
    window.addEventListener("mifda_psb_settings_updated", handlePsbUpdate);
    window.addEventListener("mifda_pendaftar_updated", handlePendaftarUpdate);
    return () => {
      window.removeEventListener("mifda_gallery_updated", handleUpdate);
      window.removeEventListener("mifda_psb_settings_updated", handlePsbUpdate);
      window.removeEventListener("mifda_pendaftar_updated", handlePendaftarUpdate);
    };
  }, []);

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveBannerSuccess(true);
    setTimeout(() => setSaveBannerSuccess(false), 2500);
  };

  const handlePhotoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Silakan pilih file gambar yang valid (JPG, PNG, WebP).");
      return;
    }

    setPhotoFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setPhotoImageSrc(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleQuickAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();

    if (!photoTitle.trim()) {
      alert("Harap masukkan judul foto.");
      return;
    }
    if (!photoImageSrc) {
      alert("Harap pilih atau unggah foto terlebih dahulu.");
      return;
    }

    const catObj = GALERI_CATEGORIES.find((c) => c.key === photoCategory);
    const categoryLabel = catObj ? catObj.label : "Galeri Pesantren";

    const newItem: GaleriFoto = {
      id: String(Date.now()),
      title: photoTitle.trim(),
      category: photoCategory,
      categoryLabel,
      imageSrc: photoImageSrc,
      caption: photoCaption.trim() || "Dokumentasi visual Pondok Pesantren Miftahul Huda Nganjuk.",
      created_at: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const updated = [newItem, ...galleryItems];
    setGalleryItems(updated);
    saveStoredGalleryItems(updated);

    // Reset form
    setPhotoTitle("");
    setPhotoCaption("");
    setPhotoFileName("");
    setPhotoSuccessMsg(true);

    setTimeout(() => {
      setPhotoSuccessMsg(false);
      setShowAddPhotoModal(false);
    }, 1200);
  };

  const totalPendaftar = pendaftarList.length;
  const pendingCount = pendaftarList.filter((p) => p.status === "pending").length;
  const recentRegistrations = pendaftarList.slice(0, 5);

  return (
    <div className="w-full flex flex-col gap-4 sm:gap-6">
      {/* 0. PSB System Quick Status Card */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
            <FontAwesomeIcon icon={faCalendarCheck} className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-xs sm:text-sm text-slate-900">
                Sistem PSB: TA {psbSettings.tahunAjaran} • {psbSettings.gelombangAktif}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  psbSettings.statusPsb === "buka"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : psbSettings.statusPsb === "segera"
                    ? "bg-amber-50 text-amber-700 border border-amber-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {psbSettings.statusPsb === "buka"
                  ? "Pendaftaran Dibuka"
                  : psbSettings.statusPsb === "segera"
                  ? "Segera Dibuka"
                  : "Ditutup"}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Kuota: {psbSettings.kuotaTerisi} dari {psbSettings.kuotaTotal} santri terisi • {psbSettings.syaratList.length} butir syarat berkas aktif
            </p>
          </div>
        </div>

        <Link
          href="/admin/psb"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-all shadow-2xs self-start sm:self-auto shrink-0"
        >
          <FontAwesomeIcon icon={faSliders} className="w-3 h-3 text-slate-300" />
          <span>Atur Sistem PSB</span>
        </Link>
      </div>

      {/* 1. Stat Cards (4 Cols) */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Total Pendaftar */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Pendaftar</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
              <FontAwesomeIcon icon={faUsers} className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {totalPendaftar}
            </span>
            <span className="text-[11px] text-slate-400 ml-1">Santri</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-emerald-600">
            <FontAwesomeIcon icon={faArrowTrendUp} className="w-2.5 h-2.5" />
            <span>Terdata di sistem</span>
          </div>
        </div>

        {/* Card 2: Menunggu Verifikasi */}
        <div className="bg-amber-50/50 rounded-2xl p-4 sm:p-5 border border-amber-300/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-amber-800">Verifikasi</span>
            <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center border border-amber-200">
              <FontAwesomeIcon icon={faTriangleExclamation} className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-amber-800 tracking-tight">
              {pendingCount}
            </span>
            <span className="text-[11px] text-amber-800/80 ml-1">Berkas</span>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-amber-800">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
            <span>Perlu tindakan verifikasi</span>
          </div>
        </div>

        {/* Card 3: Total Artikel */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Artikel Blog</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
              <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              45
            </span>
            <span className="text-[11px] text-slate-400 ml-1">Rilis</span>
          </div>
          <div className="mt-2 flex items-center gap-1 text-[11px] font-medium text-slate-500">
            <FontAwesomeIcon icon={faCircleCheck} className="w-2.5 h-2.5 text-emerald-600" />
            <span>42 Terbit, 3 Draf</span>
          </div>
        </div>

        {/* Card 4: Total Galeri Foto */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Galeri Foto</span>
            <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <FontAwesomeIcon icon={faImages} className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="mt-2.5">
            <span className="text-2xl sm:text-3xl font-extrabold text-primary tracking-tight">
              {galleryItems.length || 9}
            </span>
            <span className="text-[11px] text-slate-400 ml-1">Foto</span>
          </div>
          <div className="mt-2 flex items-center justify-between pt-1 border-t border-slate-100 text-[11px]">
            <button
              type="button"
              onClick={() => setShowAddPhotoModal(true)}
              className="font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <FontAwesomeIcon icon={faPlus} className="w-2.5 h-2.5" />
              <span>Tambah</span>
            </button>
            <Link
              href="/admin/galeri"
              className="text-slate-500 hover:text-slate-800 font-medium"
            >
              Kelola ↗
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Banner Control Section */}
      <section className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs">
        <div className="border-b border-slate-100 pb-3 mb-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faBullhorn} className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Pita Pengumuman Beranda (Top Banner Alert)
              </h3>
              <p className="text-[11px] text-slate-500">
                Teks pengumuman yang tayang di bar atas halaman publik
              </p>
            </div>
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 self-start sm:self-auto">
            Live di Beranda
          </span>
        </div>

        <form onSubmit={handleSaveBanner} className="space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
            {/* Teks Input */}
            <div className="lg:col-span-8 flex flex-col gap-1">
              <label htmlFor="bannerText" className="text-xs font-bold text-slate-700">
                Isi Teks Pengumuman
              </label>
              <input
                id="bannerText"
                type="text"
                value={bannerText}
                onChange={(e) => setBannerText(e.target.value)}
                className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:ring-1 focus:ring-primary focus:border-primary text-slate-800 transition"
              />
            </div>

            {/* Toggle Status */}
            <div className="lg:col-span-2 flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-700">Status Tayang</label>
              <button
                type="button"
                onClick={() => setBannerActive(!bannerActive)}
                className={`w-full flex items-center justify-center gap-2 h-[38px] px-3 rounded-xl border text-xs font-bold transition-all ${
                  bannerActive
                    ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                    : "bg-slate-100 border-slate-300 text-slate-500"
                }`}
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    bannerActive ? "bg-emerald-500" : "bg-slate-400"
                  }`}
                />
                <span>{bannerActive ? "Aktif" : "Nonaktif"}</span>
              </button>
            </div>

            {/* Tombol Simpan */}
            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full h-[38px] bg-primary hover:bg-primary-container text-white font-semibold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-1.5"
              >
                {saveBannerSuccess ? (
                  <>
                    <FontAwesomeIcon icon={faCheck} className="w-3 h-3 text-emerald-300" />
                    <span>Tersimpan!</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faFloppyDisk} className="w-3 h-3" />
                    <span>Simpan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* 3. Data Pendaftaran Terbaru Preview */}
      <section className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Pendaftar Santri Baru Terbaru
            </h3>
            <p className="text-[11px] text-slate-500">
              Calon santri yang baru mendaftar secara online
            </p>
          </div>
          <Link
            href="/admin/pendaftar"
            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
          >
            <span>Semua Data Pendaftar</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider font-bold text-[10px] border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">No. Resi</th>
                <th className="px-4 py-3">Nama Santri</th>
                <th className="px-4 py-3">Jenjang</th>
                <th className="px-4 py-3">Waktu</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {recentRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                    Belum ada data pendaftar baru.
                  </td>
                </tr>
              ) : (
                recentRegistrations.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-mono font-bold text-primary whitespace-nowrap">
                      {row.nomor_resi}
                    </td>
                    <td className="px-4 py-3 font-bold text-slate-900 whitespace-nowrap">
                      {row.nama_lengkap}
                    </td>
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{row.jenjangLabel}</td>
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap">{row.created_at}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          row.status === "diterima"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : row.status === "menunggu_pembayaran"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : row.status === "ditolak"
                            ? "bg-red-50 text-red-700 border border-red-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {row.status === "diterima"
                          ? "Diterima"
                          : row.status === "menunggu_pembayaran"
                          ? "Menunggu Bayar"
                          : row.status === "ditolak"
                          ? "Ditolak"
                          : "Menunggu Verifikasi"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <Link
                        href="/admin/pendaftar"
                        className="inline-flex items-center gap-1 text-primary hover:underline font-bold text-xs"
                      >
                        <span>Tinjau</span>
                        <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Quick Gallery Section */}
      <section className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
              <FontAwesomeIcon icon={faImages} className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Dokumentasi Galeri Pesantren
              </h3>
              <p className="text-[11px] text-slate-500">
                Arsip foto kegiatan, sarana madrasah, dan profil masyayikh
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAddPhotoModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary hover:bg-primary-container text-white font-semibold text-xs shadow-xs transition-all active:scale-[0.98]"
            >
              <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
              <span>Tambah Foto</span>
            </button>
            <Link
              href="/admin/galeri"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-xs transition-colors"
            >
              <span>Semua Foto ({galleryItems.length})</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5 text-slate-400" />
            </Link>
          </div>
        </div>

        {/* Gallery Preview Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {galleryItems.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/11] flex flex-col justify-end p-2.5 shadow-2xs"
            >
              <Image
                src={item.imageSrc}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10">
                <span className="inline-block px-1.5 py-0.5 rounded bg-white/20 backdrop-blur-xs text-white text-[9px] font-bold uppercase tracking-wider mb-0.5">
                  {item.categoryLabel}
                </span>
                <p className="text-white text-[11px] font-bold truncate leading-tight">
                  {item.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUICK ADD PHOTO MODAL */}
      {showAddPhotoModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowAddPhotoModal(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 flex flex-col gap-4 shadow-xl border border-slate-200 max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
                  <FontAwesomeIcon icon={faCamera} className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">
                    Tambah Foto ke Galeri
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Foto langsung tayang di galeri website
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAddPhotoModal(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                aria-label="Tutup"
              >
                <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Notification */}
            {photoSuccessMsg && (
              <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-emerald-600" />
                <span>Foto berhasil ditambahkan ke galeri!</span>
              </div>
            )}

            <form onSubmit={handleQuickAddPhoto} className="flex flex-col gap-3.5">
              {/* Judul Foto */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">
                  Judul Foto <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="Contoh: Gedung Madrasah Diniyah PPMH"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white"
                />
              </div>

              {/* Kategori */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">
                  Kategori Foto <span className="text-red-500">*</span>
                </label>
                <select
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value as GaleriKategori)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                >
                  {GALERI_CATEGORIES.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pilihan Sumber Gambar */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Sumber Foto <span className="text-red-500">*</span>
                </label>

                {/* Tabs */}
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setPhotoUploadMode("file")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                      photoUploadMode === "file"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faUpload} className="w-3 h-3" />
                    <span>Upload</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoUploadMode("url")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                      photoUploadMode === "url"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faLink} className="w-3 h-3" />
                    <span>Link URL</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoUploadMode("preset")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${
                      photoUploadMode === "preset"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faImages} className="w-3 h-3" />
                    <span>Preset</span>
                  </button>
                </div>

                {photoUploadMode === "file" && (
                  <div className="pt-0.5">
                    <input
                      type="file"
                      ref={photoFileInputRef}
                      onChange={handlePhotoFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <div
                      onClick={() => photoFileInputRef.current?.click()}
                      className="border border-dashed border-slate-300 hover:border-primary rounded-xl p-3.5 text-center cursor-pointer transition-colors bg-slate-50 hover:bg-blue-50/20 flex flex-col items-center justify-center gap-1"
                    >
                      <FontAwesomeIcon icon={faUpload} className="w-3.5 h-3.5 text-primary" />
                      <p className="text-xs font-bold text-slate-800">
                        {photoFileName ? photoFileName : "Pilih foto dari komputer / HP"}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Format JPG, PNG, atau WebP
                      </p>
                    </div>
                  </div>
                )}

                {photoUploadMode === "url" && (
                  <div className="pt-0.5">
                    <input
                      type="url"
                      value={photoImageSrc}
                      onChange={(e) => setPhotoImageSrc(e.target.value)}
                      placeholder="https://... atau /images/..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                )}

                {photoUploadMode === "preset" && (
                  <div className="pt-0.5 grid grid-cols-3 gap-1.5">
                    {[
                      { label: "Gedung Madin", url: "/images/gedung-madin.jpg" },
                      { label: "KBM Kitab", url: "/images/santri-ngaji.png" },
                      { label: "Haflah Santri", url: "/images/haflah-ppmh.jpg" },
                    ].map((preset) => (
                      <button
                        type="button"
                        key={preset.url}
                        onClick={() => setPhotoImageSrc(preset.url)}
                        className={`p-1.5 rounded-lg border text-left flex items-center gap-1.5 text-[10px] font-bold ${
                          photoImageSrc === preset.url
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-slate-200 text-slate-700"
                        }`}
                      >
                        <span className="truncate">{preset.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Thumbnail Preview */}
                {photoImageSrc && (
                  <div className="p-2 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2.5">
                    <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                      <Image
                        src={photoImageSrc}
                        alt="Preview"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-bold text-slate-700 block">
                        Pratinjau Foto
                      </span>
                      <p className="text-[10px] text-slate-400 truncate">
                        {photoImageSrc.startsWith("data:") ? "File lokal siap disimpan" : photoImageSrc}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Keterangan */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">
                  Keterangan Foto
                </label>
                <textarea
                  rows={2}
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="Keterangan singkat kegiatan atau sarana..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              {/* Tombol Simpan */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddPhotoModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-container shadow-xs"
                >
                  <FontAwesomeIcon icon={faFloppyDisk} className="w-3 h-3" />
                  <span>Simpan ke Galeri</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
