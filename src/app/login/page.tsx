"use client";

import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLock,
  faEnvelope,
  faArrowRight,
  faShieldHalved,
  faCircleExclamation,
  faEye,
  faEyeSlash,
} from "@fortawesome/free-solid-svg-icons";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getSafeRedirect = () => {
    const next = searchParams.get("next") || "/admin";
    if (next.startsWith("/admin") && !next.startsWith("//")) {
      return next;
    }
    return "/admin";
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data?.message || "Email atau kata sandi salah.");
        return;
      }

      const target = getSafeRedirect();
      // Full navigation agar cookie HttpOnly langsung dikirim & bebas cache redirect App Router
      window.location.assign(target);
    } catch {
      setError("Gagal terhubung ke server. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-surface-container-low via-surface to-surface-container py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full flex flex-col gap-8">
        {/* Header Logo */}
        <div className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="flex items-center gap-3 p-1.5 rounded-2xl group transition-transform hover:scale-105"
          >
            <div className="relative w-16 h-16 rounded-2xl bg-white border border-slate-200/90 flex items-center justify-center shadow-lg ring-4 ring-primary-fixed/30 overflow-hidden p-1.5">
              <Image
                src="/images/logo.png"
                alt="Logo PPMH Nganjuk"
                width={60}
                height={60}
                className="w-full h-full object-contain"
                priority
              />
            </div>
          </Link>

          <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
            Portal Administrasi
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-xl border border-surface-container flex flex-col gap-6">
          <div className="flex items-center gap-2 pb-4 border-b border-surface-container">
            <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Masuk Area Terproteksi
            </span>
          </div>

          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5"
            >
              <FontAwesomeIcon icon={faCircleExclamation} className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-xs font-bold text-slate-800"
              >
                Alamat Email Admin
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan email admin"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <FontAwesomeIcon icon={faEnvelope} className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-4" />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-xs font-bold text-slate-800"
              >
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 rounded-xl bg-surface border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <FontAwesomeIcon icon={faLock} className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-4" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                  aria-label="Lihat kata sandi"
                >
                  {showPassword ? (
                    <FontAwesomeIcon icon={faEyeSlash} className="w-3.5 h-3.5" />
                  ) : (
                    <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-primary text-white font-bold text-sm shadow-md hover:bg-primary-container transition-all active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? (
                  <span>Memverifikasi...</span>
                ) : (
                  <>
                    <span>Masuk ke Dashboard</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="text-[11px] text-slate-400 text-center pt-2 border-t border-surface-container">
            Hanya untuk pengelola resmi Pondok Pesantren Miftahul Huda.
          </p>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="text-xs font-semibold text-primary hover:underline"
          >
            ← Kembali ke Website Utama
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen w-full flex items-center justify-center bg-surface text-xs text-slate-500">
          Memuat halaman login...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
