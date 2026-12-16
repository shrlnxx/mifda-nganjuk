"use client";

import "@/lib/fontawesome";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faUsers,
  faFileLines,
  faImages,
  faSliders,
  faArrowUpRightFromSquare,
  faArrowRightFromBracket,
  faBars,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { getStoredPendaftarList } from "@/lib/data/pendaftar";
import {
  getStoredPsbSettings,
  DEFAULT_PSB_SETTINGS,
} from "@/lib/data/psbSettings";
import { PsbSettings } from "@/types";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentPath = usePathname() || "";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [psbSettings, setPsbSettings] = useState<PsbSettings>(DEFAULT_PSB_SETTINGS);

  useEffect(() => {
    const syncCounts = () => {
      const list = getStoredPendaftarList();
      setPendingCount(list.filter((p) => p.status === "pending").length);
    };
    const syncPsb = () => {
      setPsbSettings(getStoredPsbSettings());
    };

    syncCounts();
    syncPsb();

    window.addEventListener("mifda_pendaftar_updated", syncCounts);
    window.addEventListener("mifda_psb_settings_updated", syncPsb);
    return () => {
      window.removeEventListener("mifda_pendaftar_updated", syncCounts);
      window.removeEventListener("mifda_psb_settings_updated", syncPsb);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });
      localStorage.removeItem("mifda_admin_auth");
    } catch {
      // ignore
    }
    window.location.assign("/login");
  };

  const navItems = [
    {
      name: "Ringkasan",
      href: "/admin",
      icon: faGauge,
      active: currentPath === "/admin",
    },
    {
      name: "Pendaftar Santri",
      href: "/admin/pendaftar",
      icon: faUsers,
      count: pendingCount > 0 ? pendingCount : undefined,
      active: currentPath === "/admin/pendaftar",
    },
    {
      name: "Artikel & Berita",
      href: "/admin/artikel",
      icon: faFileLines,
      active: currentPath.startsWith("/admin/artikel"),
    },
    {
      name: "Galeri Foto",
      href: "/admin/galeri",
      icon: faImages,
      active: currentPath.startsWith("/admin/galeri"),
    },
    {
      name: "Pengaturan PSB",
      href: "/admin/psb",
      icon: faSliders,
      active: currentPath.startsWith("/admin/psb"),
    },
  ];

  const getPageTitle = () => {
    if (currentPath === "/admin") return "Ringkasan";
    if (currentPath === "/admin/pendaftar") return "Pendaftar Santri";
    if (currentPath.startsWith("/admin/psb")) return "Pengaturan PSB";
    if (currentPath.startsWith("/admin/artikel")) return "Artikel & Berita";
    if (currentPath.startsWith("/admin/galeri")) return "Galeri Foto";
    return "Panel Admin";
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 flex flex-col md:flex-row antialiased">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200 flex-col justify-between shrink-0 min-h-screen sticky top-0 h-screen">
        <div className="flex flex-col">
          {/* Brand */}
          <div className="h-16 px-5 flex items-center gap-3 border-b border-slate-200">
            <Image
              src="/images/logo.png"
              alt="Logo PPMH Nganjuk"
              width={36}
              height={36}
              className="w-9 h-9 object-contain shrink-0"
            />
            <div className="min-w-0">
              <span className="text-sm font-bold text-slate-900 block leading-tight truncate">
                PPMH Nganjuk
              </span>
              <span className="text-xs text-slate-500 block leading-tight truncate mt-0.5">
                Panel Administrasi
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-3 space-y-1 mt-2" aria-label="Navigasi Admin">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                  item.active
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <FontAwesomeIcon
                    icon={item.icon}
                    className={`w-4 h-4 shrink-0 ${
                      item.active ? "text-primary" : "text-slate-400"
                    }`}
                  />
                  <span className="truncate">{item.name}</span>
                </span>
                {item.count !== undefined && (
                  <span className="px-2 py-0.5 text-xs font-semibold tabular-nums rounded-md bg-amber-100 text-amber-800">
                    {item.count}
                  </span>
                )}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-3 border-t border-slate-200 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <FontAwesomeIcon
              icon={faArrowUpRightFromSquare}
              className="w-3.5 h-3.5 text-slate-400"
            />
            <span>Lihat Website</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:text-red-700 hover:bg-red-50 transition-colors text-left"
          >
            <FontAwesomeIcon
              icon={faArrowRightFromBracket}
              className="w-3.5 h-3.5 text-slate-400"
            />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden bg-white border-b border-slate-200 px-4 h-14 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-2.5 min-w-0">
          <Image
            src="/images/logo.png"
            alt="Logo PPMH"
            width={30}
            height={30}
            className="w-7 h-7 object-contain shrink-0"
          />
          <span className="font-bold text-sm text-slate-900 truncate">
            {getPageTitle()}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Buka menu navigasi"
        >
          <FontAwesomeIcon
            icon={mobileMenuOpen ? faXmark : faBars}
            className="w-4 h-4"
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-3 space-y-1 fixed inset-x-0 top-14 z-40 shadow-md max-h-[calc(100vh-56px)] overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition-colors ${
                item.active
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-slate-700 hover:bg-slate-100 font-medium"
              }`}
            >
              <span className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={item.icon}
                  className={`w-4 h-4 ${
                    item.active ? "text-primary" : "text-slate-400"
                  }`}
                />
                <span>{item.name}</span>
              </span>
              {item.count !== undefined && (
                <span className="px-2 py-0.5 text-xs font-semibold tabular-nums rounded-md bg-amber-100 text-amber-800">
                  {item.count}
                </span>
              )}
            </Link>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-200 flex items-center justify-between px-2">
            <Link
              href="/"
              target="_blank"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 py-2 flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3.5 h-3.5" />
              <span>Lihat Website</span>
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="text-sm font-medium text-red-600 hover:text-red-700 py-2 flex items-center gap-2"
            >
              <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Desktop Top Bar */}
        <header className="hidden md:flex h-16 bg-white border-b border-slate-200 px-8 items-center justify-between sticky top-0 z-20">
          <h1 className="text-base font-bold text-slate-900">
            {getPageTitle()}
          </h1>

          <div className="flex items-center gap-4 text-sm text-slate-600">
            <span>
              TA {psbSettings.tahunAjaran} &middot; {psbSettings.gelombangAktif}
            </span>
            <span className="h-4 w-px bg-slate-200" aria-hidden="true" />
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                psbSettings.statusPsb === "buka"
                  ? "text-emerald-700"
                  : psbSettings.statusPsb === "segera"
                  ? "text-amber-700"
                  : "text-red-700"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  psbSettings.statusPsb === "buka"
                    ? "bg-emerald-500"
                    : psbSettings.statusPsb === "segera"
                    ? "bg-amber-500"
                    : "bg-red-500"
                }`}
              />
              {psbSettings.statusPsb === "buka"
                ? "PSB Dibuka"
                : psbSettings.statusPsb === "segera"
                ? "PSB Segera"
                : "PSB Ditutup"}
            </span>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 flex-1 w-full max-w-6xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
