"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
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
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();
      if (supabase) {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) {
          // If auth fails on Supabase, check if it's admin demo credentials
          if (
            email.toLowerCase() === "admin@miftahulhuda.sch.id" &&
            password === "admin123"
          ) {
            localStorage.setItem("mifda_admin_auth", "true");
            router.push("/admin");
            return;
          }
          throw signInError;
        }

        localStorage.setItem("mifda_admin_auth", "true");
        router.push("/admin");
        return;
      } else {
        // Fallback demo auth when Supabase is not connected
        if (
          (email.toLowerCase() === "admin@miftahulhuda.sch.id" || email === "admin@mifda.com") &&
          password === "admin123"
        ) {
          localStorage.setItem("mifda_admin_auth", "true");
          router.push("/admin");
          return;
        } else {
          setError(
            "Kredensial tidak valid. Gunakan akun demo admin@miftahulhuda.sch.id / admin123 atau hubungi administrator."
          );
        }
      }
    } catch (err: any) {
      setError(err?.message || "Gagal masuk ke sistem admin.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setEmail("admin@miftahulhuda.sch.id");
    setPassword("admin123");
    localStorage.setItem("mifda_admin_auth", "true");
    router.push("/admin");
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
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5">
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
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@miftahulhuda.sch.id"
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

          {/* Demo Login Button */}
          <div className="pt-2 border-t border-surface-container flex flex-col gap-2 text-center">
            <span className="text-[11px] text-slate-400 font-medium">
              Akses Cepat Pengujian:
            </span>
            <button
              type="button"
              onClick={handleDemoLogin}
              className="w-full py-2 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-primary font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Masuk Sebagai Admin (One-Click Demo)</span>
            </button>
          </div>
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

