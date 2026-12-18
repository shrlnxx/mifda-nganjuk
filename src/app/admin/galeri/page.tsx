"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPlus,
  faMagnifyingGlass,
  faPenToSquare,
  faTrashCan,
  faEye,
  faXmark,
  faFloppyDisk,
  faCamera,
  faImages,
  faUpload,
  faLink,
  faTableCells,
  faList,
  faRotateRight,
  faCircleCheck,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import {
  INITIAL_GALLERY_ITEMS,
  GALERI_CATEGORIES,
  getStoredGalleryItems,
  saveStoredGalleryItems,
} from "@/lib/data/gallery";
import { GaleriFoto, GaleriKategori } from "@/types";

const PRESET_IMAGES = [
  { label: "Gedung Madin", url: "/images/gedung-madin.jpg" },
  { label: "KBM Kitab", url: "/images/santri-ngaji.png" },
  { label: "Haflah Santri", url: "/images/haflah-ppmh.jpg" },
  { label: "Dewan Asatidz", url: "/images/asatidz.jpg" },
  { label: "Kelas Diniyah", url: "/images/kbm-madin.jpg" },
  { label: "Maulid Nabi", url: "/images/maulid-nabi.jpg" },
  { label: "Ziarah Santri", url: "/images/ziarah-santri.jpg" },
  { label: "Abah Kyai Maftuh", url: "/images/pengasuh-abah.png" },
  { label: "Ibu Nyai Irkamah", url: "/images/pengasuh-nyai.png" },
];

export default function AdminGaleriPage() {
  const [items, setItems] = useState<GaleriFoto[]>(INITIAL_GALLERY_ITEMS);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<GaleriFoto | null>(null);
  const [previewImage, setPreviewImage] = useState<GaleriFoto | null>(null);
  const [uploadMode, setUploadMode] = useState<"file" | "url" | "preset">("file");

  // Form State
  const [formTitle, setFormTitle] = useState("");
  const [formCategory, setFormCategory] = useState<GaleriKategori>("fasilitas");
  const [formImageSrc, setFormImageSrc] = useState("");
  const [formCaption, setFormCaption] = useState("");
  const [formFileName, setFormFileName] = useState("");
  const [notification, setNotification] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load from storage on mount
  useEffect(() => {
    setItems(getStoredGalleryItems());
  }, []);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const getCategoryLabel = (cat: GaleriKategori): string => {
    const found = GALERI_CATEGORIES.find((c) => c.key === cat);
    return found ? found.label : "Galeri Pesantren";
  };

  // Open Create Modal
  const handleOpenCreate = () => {
    setEditingItem(null);
    setFormTitle("");
    setFormCategory("fasilitas");
    setFormImageSrc("/images/gedung-madin.jpg");
    setFormCaption("");
    setFormFileName("");
    setUploadMode("file");
    setShowModal(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (item: GaleriFoto) => {
    setEditingItem(item);
    setFormTitle(item.title);
    setFormCategory(item.category);
    setFormImageSrc(item.imageSrc);
    setFormCaption(item.caption);
    setFormFileName("");
    setUploadMode(item.imageSrc.startsWith("data:") ? "file" : "url");
    setShowModal(true);
  };

  // Handle Local File Upload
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
        setFormImageSrc(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Save Item
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formTitle.trim()) {
      alert("Harap masukkan judul foto.");
      return;
    }
    if (!formImageSrc) {
      alert("Harap pilih atau unggah foto terlebih dahulu.");
      return;
    }

    const categoryLabel = getCategoryLabel(formCategory);

    let updatedList: GaleriFoto[];
    if (editingItem) {
      updatedList = items.map((it) =>
        it.id === editingItem.id
          ? {
            ...it,
            title: formTitle.trim(),
            category: formCategory,
            categoryLabel,
            imageSrc: formImageSrc,
            caption: formCaption.trim(),
          }
          : it
      );
      showNotification("Foto berhasil diperbarui!");
    } else {
      const newItem: GaleriFoto = {
        id: String(Date.now()),
        title: formTitle.trim(),
        category: formCategory,
        categoryLabel,
        imageSrc: formImageSrc,
        caption: formCaption.trim() || "Dokumentasi visual Pondok Pesantren Miftahul Huda Nganjuk.",
        created_at: new Date().toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
      updatedList = [newItem, ...items];
      showNotification("Foto baru berhasil ditambahkan!");
    }

    setItems(updatedList);
    saveStoredGalleryItems(updatedList);
    setShowModal(false);
  };

  // Delete Item
  const handleDelete = (id: string, title: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus foto "${title}"?`)) {
      const updatedList = items.filter((it) => it.id !== id);
      setItems(updatedList);
      saveStoredGalleryItems(updatedList);
      showNotification("Foto berhasil dihapus.");
    }
  };

  // Reset to default
  const handleResetDefault = () => {
    if (confirm("Kembalikan daftar galeri ke 9 foto bawaan awal?")) {
      setItems(INITIAL_GALLERY_ITEMS);
      saveStoredGalleryItems(INITIAL_GALLERY_ITEMS);
      showNotification("Galeri dikembalikan ke preset awal.");
    }
  };

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.caption.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === "all" ? true : item.category === filterCat;
    return matchSearch && matchCat;
  });

  return (
    <div className="w-full flex flex-col gap-4 sm:gap-6">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2">
          <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* 1. Header Toolbar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col gap-4">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Galeri Foto Pesantren
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-blue-50 text-primary text-[11px] font-bold">
                {items.length} Foto
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5 hidden sm:block">
              Kelola arsip dokumentasi visual kegiatan dan sarana ma&apos;had di website publik
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 self-stretch sm:self-auto">
            <Link
              href="/galeri"
              target="_blank"
              className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 shrink-0"
              title="Buka Halaman Galeri Publik"
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3 text-slate-400" />
              <span className="hidden xs:inline">Lihat Web</span>
            </Link>

            <button
              onClick={handleOpenCreate}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white font-semibold text-xs shadow-xs transition-all active:scale-[0.98]"
            >
              <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
              <span>Tambah Foto Galeri</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-1 border-t border-slate-100 items-center">
          {/* Search Input */}
          <div className="sm:col-span-6 relative">
            <FontAwesomeIcon
              icon={faMagnifyingGlass}
              className="w-3 h-3 text-slate-400 absolute left-3 top-3"
            />
            <input
              type="text"
              placeholder="Cari foto berdasarkan judul / keterangan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition"
            />
          </div>

          {/* Kategori Filter */}
          <div className="sm:col-span-4">
            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            >
              <option value="all">Semua Kategori ({items.length})</option>
              {GALERI_CATEGORIES.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {cat.label} ({items.filter((it) => it.category === cat.key).length})
                </option>
              ))}
            </select>
          </div>

          {/* View Mode Switcher & Reset */}
          <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-1.5">
            <div className="p-0.5 bg-slate-100 rounded-lg flex items-center border border-slate-200">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-md text-xs transition-colors ${viewMode === "grid"
                    ? "bg-white text-primary shadow-xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                  }`}
                title="Tampilan Grid Foto"
              >
                <FontAwesomeIcon icon={faTableCells} className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`p-1.5 rounded-md text-xs transition-colors ${viewMode === "table"
                    ? "bg-white text-primary shadow-xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                  }`}
                title="Tampilan Tabel"
              >
                <FontAwesomeIcon icon={faList} className="w-3 h-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleResetDefault}
              className="p-1.5 px-2 rounded-lg border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-50 text-xs transition-colors flex items-center gap-1"
              title="Reset ke Foto Awal"
            >
              <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
              <span className="text-[10px] sm:hidden">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Gallery Content */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-8 sm:p-12 text-center border border-slate-200/80 shadow-xs flex flex-col items-center justify-center gap-2.5">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
            <FontAwesomeIcon icon={faCamera} className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-800">
            Tidak ada foto ditemukan
          </h3>
          <p className="text-xs text-slate-500 max-w-xs">
            Coba ubah kata kunci pencarian atau ganti filter kategori.
          </p>
          <button
            onClick={handleOpenCreate}
            className="mt-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary text-white text-xs font-bold shadow-xs hover:bg-primary-container"
          >
            <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
            <span>Tambah Foto Baru</span>
          </button>
        </div>
      ) : viewMode === "grid" ? (
        /* GRID VIEW */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden flex flex-col group hover:shadow-sm hover:border-slate-300 transition-all"
            >
              {/* Photo Image Frame with Aspect Ratio */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className={`${
                    item.category === "pengasuh"
                      ? "object-contain object-bottom pt-2"
                      : "object-cover"
                  } group-hover:scale-105 transition-transform duration-300`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />

                {/* Category Pill */}
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-semibold border border-white/20">
                  {item.categoryLabel}
                </span>

                {/* Lightbox Trigger */}
                <button
                  type="button"
                  onClick={() => setPreviewImage(item)}
                  className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center shadow-xs transition-transform hover:scale-110"
                  title="Perbesar Foto"
                >
                  <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors leading-snug line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                {/* Footer Card Actions */}
                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-slate-400 font-medium">
                    {item.created_at || "Dokumentasi PPMH"}
                  </span>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-primary text-xs font-semibold transition-colors"
                      title="Edit Foto"
                    >
                      <FontAwesomeIcon icon={faPenToSquare} className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.title)}
                      className="p-1 px-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition-colors"
                      title="Hapus Foto"
                    >
                      <FontAwesomeIcon icon={faTrashCan} className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider font-bold text-[10px] border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Foto</th>
                  <th className="px-4 py-3">Judul & Keterangan</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Tanggal</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Thumbnail */}
                    <td className="px-4 py-3">
                      <div
                        onClick={() => setPreviewImage(item)}
                        className="relative w-16 h-11 rounded-lg overflow-hidden bg-slate-100 cursor-pointer border border-slate-200 hover:opacity-90"
                      >
                        <Image
                          src={item.imageSrc}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                    </td>

                    {/* Judul & Caption */}
                    <td className="px-4 py-3 max-w-xs sm:max-w-md">
                      <span className="font-bold text-slate-900 text-xs block line-clamp-1">
                        {item.title}
                      </span>
                      <span className="text-[11px] text-slate-500 line-clamp-1 mt-0.5 block">
                        {item.caption}
                      </span>
                    </td>

                    {/* Kategori */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex px-2 py-0.5 rounded-md bg-blue-50 text-primary font-bold text-[10px]">
                        {item.categoryLabel}
                      </span>
                    </td>

                    {/* Tanggal */}
                    <td className="px-4 py-3 text-slate-400 whitespace-nowrap text-[11px]">
                      {item.created_at || "-"}
                    </td>

                    {/* Aksi */}
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setPreviewImage(item)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-primary hover:bg-slate-100 transition-colors"
                          title="Perbesar"
                        >
                          <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(item)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-100 transition-colors"
                          title="Edit Foto"
                        >
                          <FontAwesomeIcon icon={faPenToSquare} className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(item.id, item.title)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-slate-100 transition-colors"
                          title="Hapus"
                        >
                          <FontAwesomeIcon icon={faTrashCan} className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 3. MODAL TAMBAH / EDIT FOTO */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 flex flex-col gap-4 shadow-xl border border-slate-200 max-h-[92vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
                  <FontAwesomeIcon icon={faCamera} className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight">
                    {editingItem ? "Edit Foto Galeri" : "Tambah Foto Baru"}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Dokumentasi tampil di galeri pesantren
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                aria-label="Tutup"
              >
                <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex flex-col gap-3.5">
              {/* Judul Foto */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">
                  Judul Foto <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="Contoh: Gedung Madrasah Diniyah PPMH"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white"
                />
              </div>

              {/* Kategori */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">
                  Kategori <span className="text-red-500">*</span>
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as GaleriKategori)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
                >
                  {GALERI_CATEGORIES.map((cat) => (
                    <option key={cat.key} value={cat.key}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sumber Gambar Tabs */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-700">
                  Pilihan Foto <span className="text-red-500">*</span>
                </label>

                {/* Tabs */}
                <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setUploadMode("file")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${uploadMode === "file"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    <FontAwesomeIcon icon={faUpload} className="w-3 h-3" />
                    <span>Upload</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadMode("url")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${uploadMode === "url"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    <FontAwesomeIcon icon={faLink} className="w-3 h-3" />
                    <span>Link URL</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUploadMode("preset")}
                    className={`py-1.5 px-2 rounded-lg flex items-center justify-center gap-1 transition-all ${uploadMode === "preset"
                        ? "bg-white text-primary shadow-xs font-bold"
                        : "text-slate-600 hover:text-slate-900"
                      }`}
                  >
                    <FontAwesomeIcon icon={faImages} className="w-3 h-3" />
                    <span>Preset</span>
                  </button>
                </div>

                {uploadMode === "file" && (
                  <div className="pt-0.5">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border border-dashed border-slate-300 hover:border-primary rounded-xl p-4 text-center cursor-pointer transition-colors bg-slate-50 hover:bg-blue-50/20 flex flex-col items-center justify-center gap-1"
                    >
                      <FontAwesomeIcon icon={faUpload} className="w-4 h-4 text-primary" />
                      <p className="text-xs font-bold text-slate-800">
                        {formFileName ? formFileName : "Pilih foto dari komputer / HP"}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        Format JPG, PNG, atau WebP
                      </p>
                    </div>
                  </div>
                )}

                {uploadMode === "url" && (
                  <div className="pt-0.5">
                    <input
                      type="url"
                      value={formImageSrc}
                      onChange={(e) => setFormImageSrc(e.target.value)}
                      placeholder="https://... atau /images/..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                )}

                {uploadMode === "preset" && (
                  <div className="pt-0.5 grid grid-cols-3 gap-1.5">
                    {PRESET_IMAGES.slice(0, 6).map((preset) => (
                      <button
                        type="button"
                        key={preset.url}
                        onClick={() => setFormImageSrc(preset.url)}
                        className={`p-1.5 rounded-lg border text-left flex items-center gap-1.5 transition-all ${formImageSrc === preset.url
                            ? "border-primary bg-primary/10 text-primary font-bold"
                            : "border-slate-200 text-slate-700 hover:bg-slate-50"
                          }`}
                      >
                        <span className="text-[10px] truncate">{preset.label}</span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Pratinjau Foto */}
                {formImageSrc && (
                  <div className="p-2 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2.5">
                    <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                      <Image
                        src={formImageSrc}
                        alt="Pratinjau"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[11px] font-bold text-slate-700 block">
                        Foto Terpilih
                      </span>
                      <p className="text-[10px] text-slate-400 truncate">
                        {formImageSrc.startsWith("data:") ? "File lokal siap diunggah" : formImageSrc}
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
                  value={formCaption}
                  onChange={(e) => setFormCaption(e.target.value)}
                  placeholder="Keterangan singkat momen atau fasilitas..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              {/* Tombol Simpan */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-container shadow-xs"
                >
                  <FontAwesomeIcon icon={faFloppyDisk} className="w-3 h-3" />
                  <span>{editingItem ? "Perbarui" : "Simpan Foto"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. MODAL LIGHTBOX PREVIEW */}
      {previewImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewImage(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl flex flex-col"
          >
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-transform hover:scale-110"
              aria-label="Tutup"
            >
              <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
            </button>

            <div className="relative w-full h-64 sm:h-80 bg-black">
              <Image
                src={previewImage.imageSrc}
                alt={previewImage.title}
                fill
                className="object-contain"
              />
            </div>

            <div className="p-4 sm:p-5 bg-white flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-blue-50 text-primary text-[10px] font-bold">
                  {previewImage.categoryLabel}
                </span>
                <span className="text-[10px] text-slate-400">
                  {previewImage.created_at || "Dokumentasi PPMH"}
                </span>
              </div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                {previewImage.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {previewImage.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
