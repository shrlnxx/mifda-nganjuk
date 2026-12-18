"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlassPlus,
  faXmark,
  faChevronLeft,
  faChevronRight,
  faFilter,
  faCamera,
  faImages,
  faExpand,
} from "@fortawesome/free-solid-svg-icons";
import {
  INITIAL_GALLERY_ITEMS,
  getStoredGalleryItems,
} from "@/lib/data/gallery";
import { GaleriFoto, GaleriKategori } from "@/types";

export type CategoryKey = "all" | GaleriKategori;
export type GaleriItem = GaleriFoto;

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: "all", label: "Semua Foto" },
  { key: "fasilitas", label: "Fasilitas & Gedung" },
  { key: "kbm", label: "KBM & Diniyah" },
  { key: "haflah", label: "Haflah & Wisuda" },
  { key: "kegiatan", label: "Kegiatan & Ziarah" },
  { key: "pengasuh", label: "Masyayikh & Pengasuh" },
];

export default function GaleriViewer() {
  const [items, setItems] = useState<GaleriItem[]>(INITIAL_GALLERY_ITEMS);
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [selectedItem, setSelectedItem] = useState<GaleriItem | null>(null);

  // Sync with local storage on mount and whenever admin updates gallery
  useEffect(() => {
    setItems(getStoredGalleryItems());

    const handleUpdate = () => {
      setItems(getStoredGalleryItems());
    };

    window.addEventListener("mifda_gallery_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("mifda_gallery_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const filteredItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const currentIndex = selectedItem
    ? filteredItems.findIndex((it) => it.id === selectedItem.id)
    : -1;

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (!selectedItem || filteredItems.length === 0) return;
      const idx = filteredItems.findIndex((it) => it.id === selectedItem.id);
      const nextIdx = idx <= 0 ? filteredItems.length - 1 : idx - 1;
      setSelectedItem(filteredItems[nextIdx]);
    },
    [selectedItem, filteredItems]
  );

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      if (e) e.stopPropagation();
      if (!selectedItem || filteredItems.length === 0) return;
      const idx = filteredItems.findIndex((it) => it.id === selectedItem.id);
      const nextIdx = idx >= filteredItems.length - 1 ? 0 : idx + 1;
      setSelectedItem(filteredItems[nextIdx]);
    },
    [selectedItem, filteredItems]
  );

  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  // Keyboard Navigation: Esc, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem, handlePrev, handleNext]);

  return (
    <div className="w-full flex flex-col gap-10">
      {/* 1. Category Filter Tabs */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <FontAwesomeIcon icon={faFilter} className="w-3.5 h-3.5 text-primary" />
          <span>Kategori Dokumentasi:</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-surface-container-low rounded-2xl border border-surface-container max-w-4xl mx-auto w-full shadow-2xs">
          {CATEGORIES.map((cat) => {
            const count =
              cat.key === "all"
                ? items.length
                : items.filter((item) => item.category === cat.key).length;
            const isActive = activeCategory === cat.key;

            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.key);
                  setSelectedItem(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isActive
                    ? "bg-primary text-white shadow-md ring-2 ring-primary/20 scale-[1.02]"
                    : "text-slate-600 hover:text-slate-900 hover:bg-surface-container"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                    isActive
                      ? "bg-white/25 text-white"
                      : "bg-slate-200 text-slate-700"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Photo Grid */}
      {filteredItems.length === 0 ? (
        <div className="py-16 text-center text-slate-500 bg-surface-container-low rounded-2xl border border-surface-container">
          <FontAwesomeIcon
            icon={faCamera}
            className="w-10 h-10 mx-auto text-slate-400 mb-2"
          />
          <p className="font-bold text-slate-700">Tidak ada foto dalam kategori ini.</p>
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className="mt-3 text-xs text-primary font-bold hover:underline cursor-pointer"
          >
            Tampilkan Semua Foto
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group cursor-pointer bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-container shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative h-64 w-full overflow-hidden bg-surface-container">
                <Image
                  src={item.imageSrc}
                  alt={item.title}
                  fill
                  className={`${
                    item.category === "pengasuh"
                      ? "object-contain object-bottom pt-3"
                      : "object-cover"
                  } group-hover:scale-105 transition-transform duration-500`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                {/* Badge Category */}
                <div className="absolute top-3.5 left-3.5">
                  <span className="px-3 py-1 bg-primary text-white text-[11px] font-bold rounded-full shadow-xs">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Overlay Zoom Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedItem(item);
                  }}
                  aria-label={`Perbesar foto ${item.title}`}
                  className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/50 hover:bg-primary text-white backdrop-blur-md flex items-center justify-center shadow-md transition-all hover:scale-110 active:scale-95 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faMagnifyingGlassPlus} className="w-4 h-4" />
                </button>

                {/* Title on Image */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <h3 className="text-base font-bold leading-snug line-clamp-1 drop-shadow-xs">
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Description & Button Bar */}
              <div className="p-5 bg-surface-container-lowest flex-1 flex flex-col justify-between gap-4">
                <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                  {item.caption}
                </p>

                {/* Explicit Interactive "Tombol Perbesar Foto" */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedItem(item);
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-surface-container-low hover:bg-primary hover:text-white text-primary text-xs font-bold transition-all border border-surface-container shadow-2xs active:scale-95 group-hover:border-primary/40 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faMagnifyingGlassPlus} className="w-3.5 h-3.5" />
                  <span>Perbesar Foto</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 3. Lightbox Modal (z-[9999] Topmost Level) */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau foto: ${selectedItem.title}`}
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-8 animate-in fade-in duration-200"
        >
          {/* Close Button Top Right */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedItem(null);
            }}
            className="absolute top-4 right-4 text-white hover:text-slate-200 bg-white/15 hover:bg-white/25 w-11 h-11 flex items-center justify-center rounded-full transition-colors z-[10000] shadow-lg cursor-pointer"
            aria-label="Tutup jendela foto"
          >
            <FontAwesomeIcon icon={faXmark} className="w-6 h-6" />
          </button>

          {/* Prev Nav Button */}
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-white hover:text-slate-200 bg-black/60 hover:bg-primary w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full transition-all z-[10000] shadow-lg hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Foto sebelumnya"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Next Nav Button */}
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white hover:text-slate-200 bg-black/60 hover:bg-primary w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full transition-all z-[10000] shadow-lg hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Foto berikutnya"
          >
            <FontAwesomeIcon icon={faChevronRight} className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Modal Container Card */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-white/15 flex flex-col max-h-[92vh]"
          >
            {/* Image Preview Box */}
            <div className="relative h-[55vh] min-h-[320px] max-h-[550px] w-full bg-black/80 flex items-center justify-center">
              <Image
                src={selectedItem.imageSrc}
                alt={selectedItem.title}
                fill
                className="object-contain p-2 sm:p-4"
                priority
              />
            </div>

            {/* Modal Caption Footer */}
            <div className="p-5 sm:p-6 bg-slate-900 text-white flex flex-col gap-2 border-t border-white/10">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-secondary-fixed uppercase tracking-wider">
                  {selectedItem.categoryLabel}
                </span>
                <span className="text-xs text-slate-400 font-mono">
                  {currentIndex !== -1 ? currentIndex + 1 : 1} dari{" "}
                  {filteredItems.length} foto
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
                {selectedItem.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
