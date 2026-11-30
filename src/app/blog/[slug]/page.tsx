import React from "react";
import { ARTICLES } from "@/lib/data/articles";
import ArticleDetailView from "@/components/blog/ArticleDetailView";
import type { Metadata } from "next";

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const article = ARTICLES.find((a) => a.slug === params.slug);

  if (!article) {
    return {
      title: "Warta Pesantren | Pondok Pesantren Miftahul Huda",
      description: "Berita dan kabar terkini dari Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk.",
    };
  }

  return {
    title: `${article.judul} | Pondok Pesantren Miftahul Huda`,
    description: article.ringkasan,
    openGraph: {
      title: article.judul,
      description: article.ringkasan,
      type: "article",
      publishedTime: article.published_at,
      authors: [article.penulis],
      images: [
        {
          url: article.thumbnail_url,
          width: 1200,
          height: 630,
          alt: article.judul,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.judul,
      description: article.ringkasan,
      images: [article.thumbnail_url],
    },
  };
}

export default function ArticleDetailPage({ params }: PageProps) {
  const staticArticle = ARTICLES.find((a) => a.slug === params.slug) || null;

  return (
    <ArticleDetailView
      slug={params.slug}
      initialArticle={staticArticle}
      staticArticles={ARTICLES}
    />
  );
}
