"use client";

import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faShieldHalved,
  faCircleExclamation,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { getStoredPsbSettings, DEFAULT_PSB_SETTINGS } from "@/lib/data/psbSettings";
import { PsbSettings } from "@/types";

export default function PsbHeaderBadge() {
  const [settings, setSettings] = useState<PsbSettings>(DEFAULT_PSB_SETTINGS);

  useEffect(() => {
    setSettings(getStoredPsbSettings());

    const handleUpdate = () => {
      setSettings(getStoredPsbSettings());
    };
    window.addEventListener("mifda_psb_settings_updated", handleUpdate);
    return () => {
      window.removeEventListener("mifda_psb_settings_updated", handleUpdate);
    };
  }, []);

  const isOpen = settings.statusPsb === "buka";
  const isSoon = settings.statusPsb === "segera";

  return (
    <div className="flex flex-col items-center gap-3">
      {/* Gelombang Badge */}
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-bold text-xs uppercase tracking-wider ${
          isOpen
            ? "bg-secondary-fixed text-[#004a32]"
            : isSoon
            ? "bg-amber-100 text-amber-800 border border-amber-300"
            : "bg-red-100 text-red-800 border border-red-300"
        }`}
      >
        <FontAwesomeIcon icon={faCalendarCheck} className="w-3.5 h-3.5" />
        <span>
          {settings.gelombangAktif} • TA {settings.tahunAjaran} (
          {isOpen ? "Resmi Dibuka" : isSoon ? "Segera Dibuka" : "Pendaftaran Ditutup"}
          )
        </span>
      </div>

      {/* Hotline Panitia */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm">
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-xs text-slate-700">
          <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5 text-primary" />
          <span className="font-medium">Sistem Registrasi Mandiri Resmi</span>
        </div>
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface-container-lowest border border-surface-container shadow-xs text-slate-700">
          <FontAwesomeIcon icon={faWhatsapp} className="w-3.5 h-3.5 text-emerald-600" />
          <span>
            Hotline Panitia:{" "}
            <a
              href={`https://wa.me/62${settings.hotlineWa.replace(/^0/, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-primary hover:underline font-mono"
            >
              {settings.hotlineWa}
            </a>
          </span>
        </div>
      </div>

      {/* Notice if Closed */}
      {!isOpen && (
        <div className="mt-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs flex items-center gap-2 max-w-xl text-center">
          <FontAwesomeIcon icon={faCircleExclamation} className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            {settings.statusPsb === "segera"
              ? `Pendaftaran santri baru ${settings.gelombangAktif} TA ${settings.tahunAjaran} akan segera dibuka pada ${settings.tanggalBuka}.`
              : `Pendaftaran santri baru periode ini sedang ditutup. Hubungi panitia untuk informasi gelombang berikutnya.`}
          </span>
        </div>
      )}
    </div>
  );
}

