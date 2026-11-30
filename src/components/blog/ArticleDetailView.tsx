"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faClock,
  faArrowLeft,
  faHouse,
  faNewspaper,
  faCalendarDay,
} from "@fortawesome/free-solid-svg-icons";
import {
  type ArticleData,
  getStoredArticles,
} from "@/lib/data/articles";
import ShareButton from "@/components/blog/ShareButton";

interface ArticleDetailViewProps {
  slug: string;
  initialArticle?: ArticleData | null;
  staticArticles: ArticleData[];
}

export default function ArticleDetailView({
  slug,
  initialArticle,
  staticArticles,
}: ArticleDetailViewProps) {
  const [article, setArticle] = useState<ArticleData | null>(initialArticle || null);
  const [allArticles, setAllArticles] = useState<ArticleData[]>(staticArticles);
  const [checkedStorage, setCheckedStorage] = useState(false);

  useEffect(() => {
    const stored = getStoredArticles();
    setAllArticles(stored);
    const found = stored.find((a) => a.slug === slug);
    if (found) {
      setArticle(found);
    }
    setCheckedStorage(true);

    const handleSync = () => {
      const updated = getStoredArticles();
      setAllArticles(updated);
      const match = updated.find((a) => a.slug === slug);
      if (match) setArticle(match);
    };

    window.addEventListener("mifda_articles_updated", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener("mifda_articles_updated", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, [slug]);

  if (!article && !checkedStorage) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center py-20 text-slate-500 text-sm">
        Memuat naskah artikel...
      </div>
    );
  }

  if (!article && checkedStorage) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-50 text-primary flex items-center justify-center">
            <FontAwesomeIcon icon={faNewspaper} className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-900">Artikel Tidak Ditemukan</h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
            Artikel yang Anda tuju mungkin telah dipindahkan atau belum diterbitkan oleh redaksi.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <Link
              href="/blog"
              className="px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-xs shadow-xs hover:bg-primary-container transition-all"
            >
              Lihat Daftar Artikel
            </Link>
            <Link
              href="/"
              className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs hover:bg-slate-200 transition-all"
            >
              Ke Beranda
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const relatedArticles = allArticles.filter((a) => a.slug !== article!.slug).slice(0, 3);

  return (
    <div className="w-full flex flex-col bg-surface min-h-screen">
      {/* 1. Breadcrumb & Article Header */}
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface pt-12 pb-14 px-4 sm:px-6 lg:px-8 border-b border-surface-container">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5 text-slate-400" />
            <Link href="/blog" className="hover:text-primary transition-colors">
              Kabar Berita
            </Link>
            <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5 text-slate-400" />
            <span className="text-primary truncate max-w-[200px] sm:max-w-xs font-bold">
              {article!.kategori}
            </span>
          </nav>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3.5 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold uppercase tracking-wider">
                {article!.kategori}
              </span>
              <span className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                <FontAwesomeIcon icon={faClock} className="w-3 h-3 text-slate-400" />
                <span>{article!.read_time}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] tracking-tight leading-snug">
              {article!.judul}
            </h1>

            <div className="pt-2 flex items-center justify-between border-t border-surface-container text-xs text-slate-500 flex-wrap gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs shrink-0">
                  MH
                </div>
                <div>
                  <span className="font-bold text-slate-900 block">{article!.penulis}</span>
                  <span className="text-[11px] text-slate-400">{article!.published_at}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <ShareButton title={article!.judul} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Article Featured Image & Body */}
      <section className="w-full py-10 lg:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-10">
          <div className="relative h-[300px] sm:h-[450px] w-full rounded-3xl overflow-hidden shadow-md border border-surface-container bg-surface-container">
            <Image
              src={article!.thumbnail_url || "/images/haflah-ppmh.jpg"}
              alt={article!.judul}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="bg-surface-container-lowest p-6 sm:p-10 lg:p-12 rounded-3xl border border-surface-container shadow-xs">
            <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-sm sm:text-base space-y-5">
              {article!.konten
                .trim()
                .split("\n\n")
                .map((paragraph, idx) => (
                  <p key={idx} className="leading-relaxed whitespace-pre-line">
                    {paragraph.trim()}
                  </p>
                ))}
            </div>

            {/* Quote Callout */}
            <div className="mt-8 p-5 rounded-2xl bg-primary-fixed/30 border-l-4 border-primary">
              <p className="text-xs sm:text-sm text-slate-800 italic leading-relaxed">
                “Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk terus berkomitmen menjaga kemurnian tradisi salaf seraya adaptif terhadap kemajuan sains dan teknologi.”
              </p>
            </div>

            {/* Back Button */}
            <div className="mt-10 pt-6 border-t border-surface-container flex items-center justify-between flex-wrap gap-4">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:underline"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
                <span>Kembali ke Daftar Kabar</span>
              </Link>
              <Link
                href="/pendaftaran"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold shadow-xs hover:bg-primary-container transition-all"
              >
                <span>Daftar Santri Baru</span>
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="flex flex-col gap-6 pt-4">
              <h3 className="text-xl font-extrabold text-[#0f172a]">
                Warta Terkait Lainnya
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="bg-surface-container-lowest rounded-2xl border border-surface-container p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="relative h-36 w-full rounded-xl overflow-hidden bg-surface-container mb-3">
                      <Image
                        src={rel.thumbnail_url || "/images/haflah-ppmh.jpg"}
                        alt={rel.judul}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wider block">
                        {rel.kategori}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-primary transition-colors line-clamp-2 mt-1 leading-snug">
                        {rel.judul}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

