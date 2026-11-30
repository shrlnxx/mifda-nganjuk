import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse, faCompass, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center px-4 py-16 bg-surface">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200/90 shadow-xl text-center flex flex-col items-center gap-5">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-primary flex items-center justify-center border border-blue-100 shadow-xs">
          <FontAwesomeIcon icon={faCompass} className="w-8 h-8 text-primary" />
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-xs font-bold text-primary uppercase tracking-widest">
            Galat 404
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            Halaman Tidak Ditemukan
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Halaman yang Anda tuju mungkin telah dipindahkan atau tautan yang dimasukkan kurang tepat.
          </p>
        </div>

        <div className="w-full flex flex-col sm:flex-row items-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary hover:bg-primary-container text-white font-bold text-xs sm:text-sm shadow-xs transition-all"
          >
            <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

