"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faXmark,
  faUpload,
  faLink,
  faImages,
  faCheck,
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
import { getStoredArticles, type ArticleData } from "@/lib/data/articles";
import { GaleriFoto, GaleriKategori, PsbSettings } from "@/types";

const BANNER_STORAGE_KEY = "mifda_top_banner";
const DEFAULT_BANNER_TEXT =
  "Pendaftaran Santri Baru (PSB) TA 2025/2026 Gelombang 1 Telah Dibuka";

export default function AdminDashboardPage() {
  const [bannerText, setBannerText] = useState(DEFAULT_BANNER_TEXT);
  const [bannerActive, setBannerActive] = useState(true);
  const [saveBannerSuccess, setSaveBannerSuccess] = useState(false);

  const [psbSettings, setPsbSettings] = useState<PsbSettings>(DEFAULT_PSB_SETTINGS);
  const [pendaftarList, setPendaftarList] = useState<PendaftarItem[]>([]);
  const [articles, setArticles] = useState<ArticleData[]>([]);
  const [galleryItems, setGalleryItems] = useState<GaleriFoto[]>([]);

  // Quick Add Photo Modal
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
    setArticles(getStoredArticles());

    try {
      const savedBanner = localStorage.getItem(BANNER_STORAGE_KEY);
      if (savedBanner) {
        const parsed = JSON.parse(savedBanner) as {
          text?: string;
          active?: boolean;
        };
        if (typeof parsed.text === "string") setBannerText(parsed.text);
        if (typeof parsed.active === "boolean") setBannerActive(parsed.active);
      }
    } catch {
      // ignore
    }

    const handleGalleryUpdate = () => setGalleryItems(getStoredGalleryItems());
    const handlePsbUpdate = () => setPsbSettings(getStoredPsbSettings());
    const handlePendaftarUpdate = () => setPendaftarList(getStoredPendaftarList());
    const handleArticlesUpdate = () => setArticles(getStoredArticles());

    window.addEventListener("mifda_gallery_updated", handleGalleryUpdate);
    window.addEventListener("mifda_psb_settings_updated", handlePsbUpdate);
    window.addEventListener("mifda_pendaftar_updated", handlePendaftarUpdate);
    window.addEventListener("mifda_articles_updated", handleArticlesUpdate);
    return () => {
      window.removeEventListener("mifda_gallery_updated", handleGalleryUpdate);
      window.removeEventListener("mifda_psb_settings_updated", handlePsbUpdate);
      window.removeEventListener("mifda_pendaftar_updated", handlePendaftarUpdate);
      window.removeEventListener("mifda_articles_updated", handleArticlesUpdate);
    };
  }, []);

  useEffect(() => {
    if (!showAddPhotoModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowAddPhotoModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showAddPhotoModal]);

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      localStorage.setItem(
        BANNER_STORAGE_KEY,
        JSON.stringify({ text: bannerText.trim(), active: bannerActive })
      );
      window.dispatchEvent(new Event("mifda_banner_updated"));
    } catch {
      // ignore
    }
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
      caption:
        photoCaption.trim() ||
        "Dokumentasi visual Pondok Pesantren Miftahul Huda Nganjuk.",
      created_at: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    const updated = [newItem, ...galleryItems];
    setGalleryItems(updated);
    saveStoredGalleryItems(updated);

    setPhotoTitle("");
    setPhotoCaption("");
    setPhotoFileName("");
    setPhotoSuccessMsg(true);

    setTimeout(() => {
      setPhotoSuccessMsg(false);
      setShowAddPhotoModal(false);
    }, 1000);
  };

  const totalPendaftar = pendaftarList.length;
  const pendingCount = pendaftarList.filter((p) => p.status === "pending").length;
  const acceptedCount = pendaftarList.filter((p) => p.status === "diterima").length;
  const recentRegistrations = pendaftarList.slice(0, 6);

  const statusMeta = (status: PendaftarItem["status"]) => {
    if (status === "diterima") {
      return { label: "Diterima", dot: "bg-emerald-500", text: "text-emerald-700" };
    }
    if (status === "menunggu_pembayaran") {
      return { label: "Menunggu Bayar", dot: "bg-blue-500", text: "text-blue-700" };
    }
    if (status === "ditolak") {
      return { label: "Ditolak", dot: "bg-red-500", text: "text-red-700" };
    }
    return { label: "Perlu Verifikasi", dot: "bg-amber-500", text: "text-amber-800" };
  };

  return (
    <div className="w-full flex flex-col gap-8">
      {/* 1. Page Header + PSB Status Summary */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Ringkasan Operasional
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            {psbSettings.gelombangAktif} TA {psbSettings.tahunAjaran} &middot; Kuota terisi{" "}
            <span className="font-semibold text-slate-900 tabular-nums">
              {psbSettings.kuotaTerisi}/{psbSettings.kuotaTotal}
            </span>{" "}
            santri
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/psb"
            className="px-4 py-2 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium transition-colors"
          >
            Atur PSB
          </Link>
          <Link
            href="/admin/pendaftar"
            className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-white text-sm font-medium transition-colors"
          >
            Kelola Pendaftar
          </Link>
        </div>
      </div>

      {/* 2. Key Metrics Strip (Flat, Unified, High-Contrast) */}
      <section
        aria-label="Ringkasan Angka"
        className="bg-white rounded-xl border border-slate-200 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200"
      >
        <Link
          href="/admin/pendaftar"
          className="p-5 hover:bg-slate-50/80 transition-colors flex flex-col gap-1"
        >
          <span className="text-sm font-medium text-slate-500">Total Pendaftar</span>
          <span className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
            {totalPendaftar}
          </span>
          <span className="text-xs text-slate-500 mt-1">
            {acceptedCount} santri diterima
          </span>
        </Link>

        <Link
          href="/admin/pendaftar"
          className={`p-5 transition-colors flex flex-col gap-1 ${
            pendingCount > 0
              ? "bg-amber-50/40 hover:bg-amber-50/70"
              : "hover:bg-slate-50/80"
          }`}
        >
          <span
            className={`text-sm font-medium ${
              pendingCount > 0 ? "text-amber-800" : "text-slate-500"
            }`}
          >
            Perlu Verifikasi
          </span>
          <span
            className={`text-3xl font-bold tabular-nums mt-1 ${
              pendingCount > 0 ? "text-amber-700" : "text-slate-900"
            }`}
          >
            {pendingCount}
          </span>
          <span className="text-xs text-slate-500 mt-1">
            {pendingCount > 0 ? "Menunggu pemeriksaan berkas" : "Semua berkas terverifikasi"}
          </span>
        </Link>

        <Link
          href="/admin/artikel"
          className="p-5 hover:bg-slate-50/80 transition-colors flex flex-col gap-1"
        >
          <span className="text-sm font-medium text-slate-500">Artikel &amp; Berita</span>
          <span className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
            {articles.length}
          </span>
          <span className="text-xs text-slate-500 mt-1">Terpublikasi di situs</span>
        </Link>

        <Link
          href="/admin/galeri"
          className="p-5 hover:bg-slate-50/80 transition-colors flex flex-col gap-1"
        >
          <span className="text-sm font-medium text-slate-500">Galeri Foto</span>
          <span className="text-3xl font-bold text-slate-900 tabular-nums mt-1">
            {galleryItems.length}
          </span>
          <span className="text-xs text-slate-500 mt-1">Dokumentasi aktif</span>
        </Link>
      </section>

      {/* 3. Primary Operational Table: Pendaftar Terbaru */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Pendaftar Terbaru
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Daftar calon santri terbaru yang masuk melalui formulir pendaftaran
            </p>
          </div>
          <Link
            href="/admin/pendaftar"
            className="text-sm font-semibold text-primary hover:underline shrink-0"
          >
            Lihat semua
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 text-xs font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">No. Resi</th>
                <th className="px-5 py-3">Nama Santri</th>
                <th className="px-5 py-3">Jenjang</th>
                <th className="px-5 py-3">Tanggal</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {recentRegistrations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                    Belum ada pendaftar masuk.
                  </td>
                </tr>
              ) : (
                recentRegistrations.map((row) => {
                  const st = statusMeta(row.status);
                  return (
                    <tr
                      key={row.id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-mono text-xs font-semibold text-slate-700 whitespace-nowrap">
                        {row.nomor_resi}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-slate-900 whitespace-nowrap">
                        {row.nama_lengkap}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 whitespace-nowrap">
                        {row.jenjangLabel}
                      </td>
                      <td className="px-5 py-3.5 text-slate-500 whitespace-nowrap">
                        {row.created_at}
                      </td>
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-2 text-xs font-semibold ${st.text}`}
                        >
                          <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <Link
                          href="/admin/pendaftar"
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          Tinjau
                        </Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Secondary Row: Pengumuman Beranda (7 cols) & Galeri Terbaru (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Pengumuman Beranda */}
        <section className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Pengumuman Beranda
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Tampil di pita paling atas seluruh halaman publik
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBannerActive(!bannerActive)}
              className={`px-3 py-1 rounded-md text-xs font-semibold border transition-colors shrink-0 ${
                bannerActive
                  ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                  : "bg-slate-100 border-slate-200 text-slate-600"
              }`}
            >
              {bannerActive ? "Aktif" : "Nonaktif"}
            </button>
          </div>

          <form onSubmit={handleSaveBanner} className="mt-4 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="bannerText"
                className="text-sm font-medium text-slate-700"
              >
                Isi Teks Pengumuman
              </label>
              <input
                id="bannerText"
                type="text"
                value={bannerText}
                onChange={(e) => setBannerText(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-xs text-slate-500">
                {saveBannerSuccess ? (
                  <span className="text-emerald-700 font-medium inline-flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faCheck} className="w-3.5 h-3.5" />
                    Pengumuman tersimpan dan diperbarui.
                  </span>
                ) : (
                  "Perubahan langsung diterapkan ke halaman beranda."
                )}
              </span>

              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-white text-sm font-medium transition-colors shrink-0"
              >
                Simpan
              </button>
            </div>
          </form>
        </section>

        {/* Galeri Terbaru */}
        <section className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Galeri Terbaru
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {galleryItems.length} foto tersimpan
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowAddPhotoModal(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
              >
                <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
                <span>Tambah</span>
              </button>
              <Link
                href="/admin/galeri"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Kelola
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mt-4">
            {galleryItems.slice(0, 4).map((item) => (
              <div key={item.id} className="flex flex-col gap-1.5">
                <div className="relative rounded-lg overflow-hidden border border-slate-200 bg-slate-100 aspect-[16/10]">
                  <Image
                    src={item.imageSrc}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-xs font-medium text-slate-700 truncate">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quick Add Photo Modal */}
      {showAddPhotoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-add-photo-title"
          onClick={() => setShowAddPhotoModal(false)}
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-lg w-full p-6 flex flex-col gap-5 shadow-lg border border-slate-200 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <h3
                  id="modal-add-photo-title"
                  className="text-base font-bold text-slate-900"
                >
                  Tambah Foto Galeri
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Foto akan langsung muncul di halaman galeri publik
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowAddPhotoModal(false)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800"
                aria-label="Tutup dialog"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>
            </div>

            {photoSuccessMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-sm font-medium">
                Foto berhasil ditambahkan ke galeri.
              </div>
            )}

            <form onSubmit={handleQuickAddPhoto} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">
                  Judul Foto <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  placeholder="Contoh: Gedung Madrasah Diniyah PPMH"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">
                  Kategori <span className="text-red-600">*</span>
                </label>
                <select
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value as GaleriKategori)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                >
                  {GALERI_CATEGORIES.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-700">
                  Sumber Foto <span className="text-red-600">*</span>
                </label>

                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg text-xs font-medium">
                  <button
                    type="button"
                    onClick={() => setPhotoUploadMode("file")}
                    className={`py-2 rounded-md flex items-center justify-center gap-1.5 transition-colors ${
                      photoUploadMode === "file"
                        ? "bg-white text-slate-900 font-semibold shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faUpload} className="w-3 h-3" />
                    <span>Upload</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoUploadMode("url")}
                    className={`py-2 rounded-md flex items-center justify-center gap-1.5 transition-colors ${
                      photoUploadMode === "url"
                        ? "bg-white text-slate-900 font-semibold shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faLink} className="w-3 h-3" />
                    <span>Link URL</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotoUploadMode("preset")}
                    className={`py-2 rounded-md flex items-center justify-center gap-1.5 transition-colors ${
                      photoUploadMode === "preset"
                        ? "bg-white text-slate-900 font-semibold shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faImages} className="w-3 h-3" />
                    <span>Preset</span>
                  </button>
                </div>

                {photoUploadMode === "file" && (
                  <div>
                    <input
                      type="file"
                      ref={photoFileInputRef}
                      onChange={handlePhotoFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => photoFileInputRef.current?.click()}
                      className="w-full border border-dashed border-slate-300 hover:border-primary rounded-lg p-4 text-center bg-slate-50 hover:bg-slate-100/70 transition-colors"
                    >
                      <span className="text-sm font-medium text-slate-800 block">
                        {photoFileName || "Pilih foto dari perangkat"}
                      </span>
                      <span className="text-xs text-slate-500 block mt-0.5">
                        JPG, PNG, atau WebP
                      </span>
                    </button>
                  </div>
                )}

                {photoUploadMode === "url" && (
                  <input
                    type="url"
                    value={photoImageSrc}
                    onChange={(e) => setPhotoImageSrc(e.target.value)}
                    placeholder="https://... atau /images/..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  />
                )}

                {photoUploadMode === "preset" && (
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: "Gedung Madin", url: "/images/gedung-madin.jpg" },
                      { label: "KBM Kitab", url: "/images/santri-ngaji.png" },
                      { label: "Haflah Santri", url: "/images/haflah-ppmh.jpg" },
                    ].map((preset) => (
                      <button
                        type="button"
                        key={preset.url}
                        onClick={() => setPhotoImageSrc(preset.url)}
                        className={`p-2 rounded-lg border text-xs font-medium text-center transition-colors ${
                          photoImageSrc === preset.url
                            ? "border-primary bg-primary/10 text-primary font-semibold"
                            : "border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                )}

                {photoImageSrc && (
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center gap-3">
                    <div className="relative w-14 h-10 rounded overflow-hidden bg-slate-200 shrink-0">
                      <Image
                        src={photoImageSrc}
                        alt="Pratinjau foto"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-xs font-semibold text-slate-800 block">
                        Pratinjau
                      </span>
                      <p className="text-xs text-slate-500 truncate">
                        {photoImageSrc.startsWith("data:")
                          ? "File lokal siap disimpan"
                          : photoImageSrc}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-slate-700">
                  Keterangan
                </label>
                <textarea
                  rows={2}
                  value={photoCaption}
                  onChange={(e) => setPhotoCaption(e.target.value)}
                  placeholder="Keterangan singkat kegiatan atau sarana..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowAddPhotoModal(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-medium hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium hover:bg-primary-container"
                >
                  Simpan ke Galeri
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
