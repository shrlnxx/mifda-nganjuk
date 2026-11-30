"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDay,
  faClock,
  faArrowRight,
  faStar,
  faNewspaper,
  faChevronRight,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import {
  type ArticleData,
  type AgendaData,
  getStoredArticles,
} from "@/lib/data/articles";

interface BlogFeedProps {
  initialArticles: ArticleData[];
  agendas: AgendaData[];
}

export default function BlogFeed({ initialArticles, agendas }: BlogFeedProps) {
  const [articles, setArticles] = useState<ArticleData[]>(initialArticles);

  useEffect(() => {
    // Load persisted articles created from Admin Panel
    setArticles(getStoredArticles());

    const handleUpdate = () => {
      setArticles(getStoredArticles());
    };

    window.addEventListener("mifda_articles_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("mifda_articles_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  const featuredArticle = articles[0] || initialArticles[0];
  const regularArticles = articles.slice(1);

  return (
    <>
      {/* Featured Headline Story */}
      {featuredArticle && (
        <section className="w-full py-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <article className="relative bg-surface-container-lowest rounded-3xl shadow-sm border border-surface-container overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 group hover:shadow-xl transition-all duration-300">
              <div className="lg:col-span-7 relative min-h-[320px] lg:min-h-[460px] overflow-hidden bg-surface-container">
                <Image
                  src={featuredArticle.thumbnail_url || "/images/haflah-ppmh.jpg"}
                  alt={featuredArticle.judul}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                />
                <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    <FontAwesomeIcon icon={faStar} className="w-3 h-3 text-secondary-fixed" />
                    <span>Sorotan Utama</span>
                  </span>
                  <span className="px-3 py-1.5 rounded-xl bg-surface-container-lowest/90 backdrop-blur-md text-primary font-bold text-xs shadow-xs">
                    {featuredArticle.kategori}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-surface-container-lowest gap-6">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
                    <span className="text-primary font-bold">{featuredArticle.penulis}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1.5">
                      <FontAwesomeIcon icon={faCalendarDay} className="w-3 h-3 text-slate-400" />
                      <span>{featuredArticle.published_at}</span>
                    </span>
                  </div>

                  <Link href={`/blog/${featuredArticle.slug}`}>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] hover:text-primary transition-colors leading-snug tracking-tight">
                      {featuredArticle.judul}
                    </h2>
                  </Link>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {featuredArticle.ringkasan}
                  </p>
                </div>

                <div className="pt-4 border-t border-surface-container flex items-center justify-between">
                  <Link
                    href={`/blog/${featuredArticle.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold hover:bg-primary-container transition-all shadow-xs"
                  >
                    <span>Baca Selengkapnya</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
                  </Link>
                  <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <FontAwesomeIcon icon={faClock} className="w-3 h-3 text-slate-400" />
                    <span>{featuredArticle.read_time}</span>
                  </span>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Main Stream & Agenda Sidebar */}
      <section className="w-full pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Articles Grid (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon icon={faNewspaper} className="w-4 h-4 text-primary" />
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0f172a] tracking-tight">
                  Kabar &amp; Warta Terkini
                </h2>
              </div>
              <span className="text-xs text-slate-500 font-medium">
                {articles.length} Artikel Terpublikasi
              </span>
            </div>

            {regularArticles.length === 0 ? (
              <div className="p-8 text-center text-slate-500 bg-surface-container-lowest rounded-2xl border border-surface-container">
                Belum ada artikel lainnya yang diterbitkan.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {regularArticles.map((article) => (
                  <article
                    key={article.id}
                    className="bg-surface-container-lowest rounded-2xl border border-surface-container shadow-xs overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
                  >
                    <div className="flex flex-col">
                      <div className="relative h-48 w-full overflow-hidden bg-surface-container">
                        <Image
                          src={article.thumbnail_url || "/images/haflah-ppmh.jpg"}
                          alt={article.judul}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-primary text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
                          {article.kategori}
                        </span>
                      </div>

                      <div className="p-5 flex flex-col gap-2.5">
                        <div className="flex items-center gap-2 text-slate-400 text-xs">
                          <FontAwesomeIcon icon={faCalendarDay} className="w-3 h-3 text-primary" />
                          <span>{article.published_at}</span>
                        </div>

                        <Link href={`/blog/${article.slug}`}>
                          <h3 className="text-base font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                            {article.judul}
                          </h3>
                        </Link>

                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                          {article.ringkasan}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-surface-container flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-500">
                        {article.penulis}
                      </span>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="text-primary font-bold hover:underline inline-flex items-center gap-1.5"
                      >
                        <span>Baca artikel</span>
                        <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Right: Sidebar Widgets (4 cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-6">
            {/* Widget 1: Agenda Kegiatan */}
            <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container shadow-xs flex flex-col gap-5">
              <div className="flex items-center justify-between pb-3 border-b border-surface-container">
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon icon={faCalendarDays} className="w-4 h-4 text-primary" />
                  <h3 className="text-base font-extrabold text-slate-900">
                    Agenda Pesantren
                  </h3>
                </div>
                <span className="text-[11px] font-bold text-primary uppercase tracking-wider bg-primary-fixed/40 px-2.5 py-0.5 rounded-full">
                  Bulan Ini
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {agendas.map((agenda) => (
                  <div
                    key={agenda.id}
                    className="p-3.5 rounded-2xl bg-surface-container-low flex items-start gap-3.5 hover:bg-surface-container transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary text-white flex flex-col items-center justify-center shrink-0 shadow-xs">
                      <span className="text-[9px] font-bold uppercase tracking-wider leading-none">
                        {agenda.bulan}
                      </span>
                      <span className="text-base font-extrabold leading-tight mt-0.5">
                        {agenda.tanggal}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wide">
                        {agenda.kategori}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                        {agenda.judul}
                      </h4>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                        <FontAwesomeIcon icon={faClock} className="w-2.5 h-2.5" />
                        <span>{agenda.waktu}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Widget 2: Unduh Brosur PSB */}
            <div className="bg-gradient-to-br from-primary via-primary-container to-[#1e3a8a] text-white p-6 sm:p-7 rounded-3xl shadow-md flex flex-col gap-4">
              <span className="text-xs font-bold text-secondary-fixed uppercase tracking-wider">
                Informasi Calon Santri
              </span>
              <h3 className="text-lg font-extrabold leading-snug">
                Brosur &amp; Panduan Pendaftaran Santri Baru TA 2025/2026
              </h3>
              <p className="text-xs text-white/80 leading-relaxed">
                Pelajari rincian kurikulum madrasah, jadwal harian santri salaf, serta biaya masuk secara lengkap.
              </p>
              <Link
                href="/pendaftaran"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white text-primary font-bold text-xs sm:text-sm shadow-xs hover:bg-surface-container-low transition-all"
              >
                <span>Daftar Santri Baru Sekarang</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

