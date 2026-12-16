"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBullhorn,
  faArrowRight,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

interface TopBannerAlertProps {
  message?: string;
  linkHref?: string;
  linkLabel?: string;
}

const BANNER_STORAGE_KEY = "mifda_top_banner";

export default function TopBannerAlert({
  message = "Pendaftaran Santri Baru (PSB) TA 2025/2026 Gelombang 1 Telah Dibuka",
  linkHref = "/pendaftaran",
  linkLabel = "Info Persyaratan & Daftar",
}: TopBannerAlertProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [bannerText, setBannerText] = useState(message);

  useEffect(() => {
    const loadBanner = () => {
      try {
        const raw = localStorage.getItem(BANNER_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw) as { text?: string; active?: boolean };
        if (typeof parsed.text === "string" && parsed.text.trim()) {
          setBannerText(parsed.text);
        }
        if (typeof parsed.active === "boolean") {
          setIsVisible(parsed.active);
        }
      } catch {
        // ignore
      }
    };

    loadBanner();
    window.addEventListener("mifda_banner_updated", loadBanner);
    window.addEventListener("storage", loadBanner);
    return () => {
      window.removeEventListener("mifda_banner_updated", loadBanner);
      window.removeEventListener("storage", loadBanner);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Pengumuman Penting"
      className="relative z-50 w-full bg-inverse-surface text-inverse-on-surface py-1.5 sm:py-2 px-3 sm:px-6 lg:px-8 border-b border-surface-container-highest/10 transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4 text-xs">
        <Link
          href={linkHref}
          className="flex items-center gap-2 font-medium min-w-0 hover:text-secondary-fixed transition-colors text-[11px] sm:text-xs"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-secondary-fixed shrink-0">
            <FontAwesomeIcon icon={faBullhorn} className="w-2.5 h-2.5" />
          </span>
          <span className="tracking-tight sm:tracking-wide truncate">
            {bannerText}
          </span>
        </Link>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={linkHref}
            className="hidden sm:inline-flex items-center gap-1.5 font-semibold text-secondary-fixed hover:text-white transition-colors underline underline-offset-4 text-xs"
          >
            <span>{linkLabel}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
          </Link>
          <button
            onClick={() => setIsVisible(false)}
            aria-label="Tutup pemberitahuan"
            className="text-inverse-on-surface/60 hover:text-white transition-colors p-1 rounded cursor-pointer"
          >
            <FontAwesomeIcon icon={faXmark} className="w-3 h-3" />
          </button>
        </div>
      </div>
    </aside>
  );
}
