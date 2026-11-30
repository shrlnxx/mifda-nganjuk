"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faRotateRight,
  faGauge,
} from "@fortawesome/free-solid-svg-icons";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin Page Error:", error);
  }, [error]);

  return (
    <div className="p-6 md:p-10 max-w-xl mx-auto my-12 bg-white rounded-3xl border border-slate-200 shadow-sm text-center flex flex-col items-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
        <FontAwesomeIcon icon={faTriangleExclamation} className="w-6 h-6 text-amber-500" />
      </div>
      <h2 className="text-xl font-bold text-slate-900">
        Kendala Memuat Panel Admin
      </h2>
      <p className="text-xs sm:text-sm text-slate-500 max-w-sm">
        Terjadi kendala saat memuat data modul admin ini. Silakan coba kembali atau kembali ke dashboard.
      </p>
      <div className="flex items-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => reset()}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white font-bold text-xs shadow-xs hover:bg-primary-container transition-all"
        >
          <FontAwesomeIcon icon={faRotateRight} className="w-3.5 h-3.5" />
          <span>Muat Ulang Modul</span>
        </button>
        <Link
          href="/admin"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs hover:bg-slate-200 transition-all"
        >
          <FontAwesomeIcon icon={faGauge} className="w-3.5 h-3.5" />
          <span>Ke Dashboard</span>
        </Link>
      </div>
    </div>
  );
}

