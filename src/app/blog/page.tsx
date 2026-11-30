import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { ARTICLES, AGENDAS } from "@/lib/data/articles";
import BlogFeed from "@/components/blog/BlogFeed";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kabar & Warta Pesantren | Pondok Pesantren Miftahul Huda Nganjuk",
  description:
    "Portal informasi resmi, prestasi santri, agenda madrasah, pengajian kitab turats, dan kegiatan sosial Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk.",
};

export default function BlogIndexPage() {
  return (
    <div className="w-full flex flex-col bg-surface min-h-screen">
      {/* 1. Header Section */}
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface py-12 lg:py-16 border-b border-surface-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5 text-slate-400" />
            <span className="text-primary font-bold">Kabar &amp; Warta</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary w-fit text-xs font-bold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>Portal Warta Resmi Ma&apos;had</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight">
                Warta &amp; Kabar Pesantren Miftahul Huda
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Informasi terkini, agenda pengajian asatidz, prestasi sains santri, dan amaliyah dakwah dari lereng Gunung Wilis, Cerme, Pace, Nganjuk.
              </p>
            </div>

            <div className="flex items-center gap-6 shrink-0 bg-surface-container-lowest px-6 py-4 rounded-2xl shadow-xs border border-surface-container">
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-primary leading-tight">
                  140+
                </span>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  Artikel Terbit
                </span>
              </div>
              <div className="w-px h-8 bg-surface-container" />
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-extrabold text-secondary leading-tight">
                  18
                </span>
                <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                  Angkatan Santri
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Interactive Feed (Realtime Synced with Admin Publications) */}
      <BlogFeed initialArticles={ARTICLES} agendas={AGENDAS} />
    </div>
  );
}
