import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faCamera,
  faCircleInfo,
} from "@fortawesome/free-solid-svg-icons";
import GaleriViewer from "@/components/galeri/GaleriViewer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri & Fasilitas Kampus | Pondok Pesantren Miftahul Huda Nganjuk",
  description:
    "Dokumentasi fasilitas gedung, suasana KBM kitab turats, prosesi haflah santri, serta kegiatan ekstrakurikuler di Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk.",
};

export default function GaleriPage() {
  return (
    <div className="w-full flex flex-col bg-surface min-h-screen">
      {/* Header & Breadcrumb */}
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface py-14 sm:py-16 border-b border-surface-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <FontAwesomeIcon
              icon={faChevronRight}
              className="w-2.5 h-2.5 text-slate-400"
            />
            <span className="text-primary font-bold">Galeri Pesantren</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider self-start ring-1 ring-primary/20">
                <FontAwesomeIcon icon={faCamera} className="w-3.5 h-3.5" />
                <span>Dokumentasi Visual & Kegiatan</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight">
                Galeri Kampus & Keseharian Santri
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Menyaksikan langsung suasana asri pesantren di lereng Gunung Wilis, ketekunan thalabul ilmi para santri, sarana gedung, dan kebersamaan dengan para masyayikh.
              </p>
            </div>

            <div className="hidden lg:flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-surface-container-lowest border border-surface-container text-xs text-slate-600 shadow-2xs">
              <FontAwesomeIcon icon={faCircleInfo} className="w-3.5 h-3.5 text-primary" />
              <span>Klik tombol perbesar pada foto untuk melihat ukuran penuh</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Interactive Gallery */}
      <section className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <GaleriViewer />
        </div>
      </section>
    </div>
  );
}
