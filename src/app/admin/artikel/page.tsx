"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faMagnifyingGlass,
  faCircleCheck,
  faEye,
  faPenToSquare,
  faTrashCan,
  faXmark,
  faFloppyDisk,
  faUpload,
  faLink,
  faImages,
  faArrowUpRightFromSquare,
  faNewspaper,
  faClock,
  faCalendarDay,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import {
  ARTICLES,
  getStoredArticles,
  saveStoredArticles,
  resetStoredArticles,
  type ArticleData,
} from "@/lib/data/articles";

const PRESET_ARTICLE_IMAGES = [
  { label: "Haflah Santri", url: "/images/haflah-ppmh.jpg" },
  { label: "Santri Ngaji Kitab", url: "/images/santri-ngaji.png" },
  { label: "Kelas Diniyah", url: "/images/kbm-madin.jpg" },
  { label: "Gedung Madrasah", url: "/images/gedung-madin.jpg" },
  { label: "Dewan Asatidz", url: "/images/asatidz.jpg" },
  { label: "Ziarah Santri", url: "/images/ziarah-santri.jpg" },
  { label: "Masyayikh & Pengasuh", url: "/images/masyayikh-hero.jpg" },
  { label: "Maulid Nabi", url: "/images/maulid-nabi.jpg" },
];

const KATEGORI_OPTIONS = [
  "Wisuda & Tahfidz",
  "Prestasi Sains",
  "Bakti Sosial",
  "Kajian Turats",
  "Pengumuman",
  "Kegiatan Santri",
  "Pendidikan RA",
];

export default function AdminArtikelPage() {
  const [articles, setArticles] = useState<ArticleData[]>(ARTICLES);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<ArticleData | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Form State
  const [formJudul, setFormJudul] = useState("");
  const [formKategori, setFormKategori] = useState("Prestasi Sains");
  const [formRingkasan, setFormRingkasan] = useState("");
  const [formKonten, setFormKonten] = useState("");
  const [formPenulis, setFormPenulis] = useState("Redaksi PPMH");
  const [formThumbnailUrl, setFormThumbnailUrl] = useState("/images/haflah-ppmh.jpg");
  const [formFileName, setFormFileName] = useState("");
  const [uploadMode, setUploadMode] = useState<"file" | "preset" | "url">("file");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from local storage on mount
  useEffect(() => {
    setArticles(getStoredArticles());

    const handleSync = () => {
      setArticles(getStoredArticles());
    };

    window.addEventListener("mifda_articles_updated", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("mifda_articles_updated", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  const filteredArticles = articles.filter((item) => {
    const matchSearch =
      item.judul.toLowerCase().includes(search.toLowerCase()) ||
      item.ringkasan.toLowerCase().includes(search.toLowerCase()) ||
      item.penulis.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "all" ? true : item.kategori === filterCat;
    return matchSearch && matchCat;
  });

  const handleOpenCreate = () => {
    setEditingArticle(null);
    setFormJudul("");
    setFormKategori("Prestasi Sains");
    setFormRingkasan("");
    setFormKonten("");
    setFormPenulis("Redaksi PPMH");
    setFormThumbnailUrl("/images/haflah-ppmh.jpg");
    setFormFileName("");
    setUploadMode("file");
    setShowModal(true);
  };

  const handleOpenEdit = (article: ArticleData) => {
    setEditingArticle(article);
    setFormJudul(article.judul);
    setFormKategori(article.kategori);
    setFormRingkasan(article.ringkasan);
    setFormKonten(article.konten);
    setFormPenulis(article.penulis);
    setFormThumbnailUrl(article.thumbnail_url);
    setFormFileName("");
    setUploadMode(
      article.thumbnail_url.startsWith("data:")
        ? "file"
        : article.thumbnail_url.startsWith("http")
        ? "url"
        : "preset"
    );
    setShowModal(true);
  };

  // Handle local file upload via FileReader
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Silakan pilih file gambar yang valid (JPG, PNG, WebP).");
      return;
    }

    setFormFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFormThumbnailUrl(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus artikel "${title}"?`)) {
      const updated = articles.filter((a) => a.id !== id);
      setArticles(updated);
      saveStoredArticles(updated);
      showToast("Artikel berhasil dihapus dari publikasi.");
    }
  };

  const handleResetDefaults = () => {
    if (
      confirm(
        "Kembalikan daftar artikel ke setelan awal sistem? Artikel buatan Anda akan terhapus."
      )
    ) {
      const defaults = resetStoredArticles();
      setArticles(defaults);
      showToast("Daftar artikel berhasil dikembalikan ke standar awal.");
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formJudul.trim() || !formRingkasan.trim() || !formKonten.trim()) {
      alert("Mohon lengkapi judul, ringkasan, dan isi konten artikel.");
      return;
    }

    const wordsCount = formKonten.trim().split(/\s+/).length;
    const readTimeMinutes = Math.max(1, Math.ceil(wordsCount / 150));
    const calculatedReadTime = `${readTimeMinutes} Menit Baca`;

    if (editingArticle) {
      const updatedArticles = articles.map((a) => {
        if (a.id === editingArticle.id) {
          return {
            ...a,
            judul: formJudul,
            kategori: formKategori,
            ringkasan: formRingkasan,
            konten: formKonten,
            penulis: formPenulis,
            thumbnail_url: formThumbnailUrl || "/images/haflah-ppmh.jpg",
            read_time: calculatedReadTime,
          };
        }
        return a;
      });

      setArticles(updatedArticles);
      saveStoredArticles(updatedArticles);
      showToast(`Artikel "${formJudul}" berhasil diperbarui!`);
    } else {
      const baseSlug = formJudul
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;

      const newArticle: ArticleData = {
        id: String(Date.now()),
        judul: formJudul,
        slug: uniqueSlug,
        kategori: formKategori,
        ringkasan: formRingkasan,
        konten: formKonten,
        penulis: formPenulis || "Redaksi PPMH",
        thumbnail_url: formThumbnailUrl || "/images/haflah-ppmh.jpg",
        published_at: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
        read_time: calculatedReadTime,
      };

      const updatedArticles = [newArticle, ...articles];
      setArticles(updatedArticles);
      saveStoredArticles(updatedArticles);
      showToast(`Artikel baru "${formJudul}" berhasil diterbitkan ke website publik!`);
    }

    setShowModal(false);
  };

  return (
    <div className="w-full flex flex-col gap-4 sm:gap-6">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-18 right-4 z-50 bg-emerald-600 text-white text-xs sm:text-sm font-semibold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 animate-in slide-in-from-top-3 duration-200">
          <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-emerald-200" />
          <span>{notification}</span>
        </div>
      )}

      {/* 1. Header & Quick Actions */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
              <span>Manajemen Artikel &amp; Warta Ma&apos;had</span>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-primary text-xs font-bold border border-blue-200">
                {articles.length} Terbit
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Publikasikan warta kegiatan santri, prestasi olimpiade, liputan kajian turats, dan pengumuman resmi
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            <Link
              href="/blog"
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors"
            >
              <span>Lihat Halaman Blog</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3 text-slate-400" />
            </Link>

            <button
              onClick={handleOpenCreate}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white font-semibold text-xs shadow-xs transition-all cursor-pointer active:scale-[0.98]"
            >
              <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
              <span>Tulis Artikel Baru</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-1 border-t border-slate-100">
          <div className="sm:col-span-8 relative">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="w-3 h-3 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Cari artikel berdasarkan judul, penulis, atau kata kunci ringkasan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition"
            />
          </div>

          <div className="sm:col-span-4 flex items-center gap-2">
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            >
              <option value="all">Semua Kategori ({articles.length})</option>
              {KATEGORI_OPTIONS.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <button
              onClick={handleResetDefaults}
              className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 text-xs shrink-0"
              title="Reset ke artikel standar"
            >
              <FontAwesomeIcon icon={faRotateRight} className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. Grid Daftar Artikel */}
      {filteredArticles.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-2xs flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
            <FontAwesomeIcon icon={faNewspaper} className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-700">Tidak ada artikel yang cocok</h3>
          <p className="text-xs text-slate-400 max-w-sm">
            Coba ubah kata kunci pencarian atau pilih kategori lain untuk menemukan artikel.
          </p>
          <button
            onClick={() => {
              setSearch("");
              setFilterCat("all");
            }}
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between group"
            >
              <div>
                {/* Thumbnail Image */}
                <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={article.thumbnail_url}
                    alt={article.judul}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2.5 py-1 rounded-lg bg-primary/90 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      {article.kategori}
                    </span>
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[11px] text-slate-400">
                    <span className="flex items-center gap-1">
                      <FontAwesomeIcon icon={faCalendarDay} className="w-2.5 h-2.5" />
                      <span>{article.published_at}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <FontAwesomeIcon icon={faClock} className="w-2.5 h-2.5" />
                      <span>{article.read_time}</span>
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {article.judul}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {article.ringkasan}
                  </p>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[11px] font-medium text-slate-500 truncate max-w-[130px]">
                  Oleh: {article.penulis}
                </span>

                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    href={`/blog/${article.slug}`}
                    target="_blank"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-slate-200/60 transition-colors"
                    title="Buka Halaman Artikel Publik"
                  >
                    <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={() => handleOpenEdit(article)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-200/60 transition-colors"
                    title="Edit Artikel"
                  >
                    <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDelete(article.id, article.judul)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-slate-200/60 transition-colors"
                    title="Hapus Artikel"
                  >
                    <FontAwesomeIcon icon={faTrashCan} className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. MODAL TULIS / EDIT ARTIKEL */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full p-5 sm:p-7 flex flex-col gap-4 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
                  <FontAwesomeIcon icon={faNewspaper} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 leading-tight">
                    {editingArticle ? "Perbarui Artikel Warta" : "Tulis Artikel & Warta Baru"}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Artikel langsung terbit di website publik (`/blog`) setelah disimpan
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                aria-label="Tutup"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-4">
              {/* Judul Artikel */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Judul Warta / Artikel <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formJudul}
                  onChange={(e) => setFormJudul(e.target.value)}
                  placeholder="Contoh: Santri Miftahul Huda Raih Medali Emas Olimpiade Sains"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white"
                />
              </div>

              {/* Kategori & Penulis */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Kategori Warta <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formKategori}
                    onChange={(e) => setFormKategori(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                  >
                    {KATEGORI_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-800">
                    Penulis / Biro Redaksi <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formPenulis}
                    onChange={(e) => setFormPenulis(e.target.value)}
                    placeholder="Contoh: Redaksi PPMH / Biro Tahfidz"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              {/* UPLOAD & PILIHAN GAMBAR THUMBNAIL (Fasilitas Upload Baru) */}
              <div className="flex flex-col gap-2 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800">
                    Foto Thumbnail / Gambar Utama Artikel <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[10px] text-slate-500">Tampil di kartu &amp; detail berita</span>
                </div>

                {/* Upload Mode Tabs */}
                <div className="grid grid-cols-3 gap-1 p-1 bg-slate-200/70 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setUploadMode("file")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      uploadMode === "file"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faUpload} className="w-3 h-3" />
                    <span>Upload Foto</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setUploadMode("preset")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      uploadMode === "preset"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faImages} className="w-3 h-3" />
                    <span>Pilih Preset</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setUploadMode("url")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                      uploadMode === "url"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <FontAwesomeIcon icon={faLink} className="w-3 h-3" />
                    <span>Input URL</span>
                  </button>
                </div>

                {/* Tab 1: Upload File dari Komputer / HP */}
                {uploadMode === "file" && (
                  <div className="pt-1">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-300 hover:border-primary rounded-xl p-4 text-center cursor-pointer transition-colors bg-white hover:bg-blue-50/20 flex flex-col items-center justify-center gap-1.5"
                    >
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-primary flex items-center justify-center">
                        <FontAwesomeIcon icon={faUpload} className="w-3.5 h-3.5" />
                      </div>
                      <p className="text-xs font-bold text-slate-800">
                        {formFileName ? formFileName : "Klik untuk memilih foto dari komputer / HP"}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Mendukung format JPG, PNG, atau WebP
                      </p>
                    </div>
                  </div>
                )}

                {/* Tab 2: Pilih Preset Koleksi Pesantren */}
                {uploadMode === "preset" && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 max-h-40 overflow-y-auto">
                    {PRESET_ARTICLE_IMAGES.map((preset, idx) => (
                      <div
                        key={idx}
                        onClick={() => setFormThumbnailUrl(preset.url)}
                        className={`relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all flex flex-col ${
                          formThumbnailUrl === preset.url
                            ? "border-primary ring-2 ring-primary/20 scale-[0.98]"
                            : "border-slate-200 hover:border-slate-300 opacity-80 hover:opacity-100"
                        }`}
                      >
                        <div className="relative h-14 w-full bg-slate-200">
                          <Image src={preset.url} alt={preset.label} fill className="object-cover" />
                        </div>
                        <span className="p-1 text-[10px] font-bold text-center bg-white text-slate-800 truncate">
                          {preset.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 3: Input URL Gambar Langsung */}
                {uploadMode === "url" && (
                  <div className="pt-1">
                    <input
                      type="text"
                      value={formThumbnailUrl}
                      onChange={(e) => setFormThumbnailUrl(e.target.value)}
                      placeholder="Masukkan URL foto (https://... atau /images/...)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                )}

                {/* Live Thumbnail Preview */}
                {formThumbnailUrl && (
                  <div className="mt-2 flex items-center gap-3 p-2 bg-white rounded-xl border border-slate-200">
                    <div className="relative w-16 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                      <Image
                        src={formThumbnailUrl}
                        alt="Pratinjau Foto"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold text-emerald-600 block">
                        ✓ Foto Terpasang
                      </span>
                      <p className="text-[11px] text-slate-500 truncate">
                        {formFileName ? formFileName : formThumbnailUrl}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Ringkasan Singkat */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-800">
                    Ringkasan Singkat (Lead / Teaser Berita) <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[10px] text-slate-400">1-2 kalimat pengantar</span>
                </div>
                <textarea
                  rows={2}
                  required
                  value={formRingkasan}
                  onChange={(e) => setFormRingkasan(e.target.value)}
                  placeholder="Ringkasan singkat yang menarik minat pembaca di halaman daftar berita..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                />
              </div>

              {/* Isi Konten Artikel */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Isi Naskah Artikel Lengkap <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={7}
                  required
                  value={formKonten}
                  onChange={(e) => setFormKonten(e.target.value)}
                  placeholder="Tuliskan naskah berita lengkap di sini. Gunakan baris baru antar paragraf agar mudah dibaca..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary leading-relaxed"
                />
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-container shadow-xs transition-all cursor-pointer active:scale-[0.98]"
                >
                  <FontAwesomeIcon icon={faFloppyDisk} className="w-3.5 h-3.5" />
                  <span>{editingArticle ? "Perbarui Artikel" : "Terbitkan Artikel Sekarang"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
