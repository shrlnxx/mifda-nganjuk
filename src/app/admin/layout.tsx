"use client";

import "@/lib/fontawesome";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faUsers,
  faFileLines,
  faImages,
  faSliders,
  faGlobe,
  faArrowRightFromBracket,
  faBars,
  faXmark,
  faGraduationCap,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentPath = usePathname() || "";
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      localStorage.removeItem("mifda_admin_auth");
    } catch {
      // ignore
    }
    router.replace("/login");
    router.refresh();
  };

  const navItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: faGauge,
      active: currentPath === "/admin",
    },
    {
      name: "Data Pendaftar",
      href: "/admin/pendaftar",
      icon: faUsers,
      badge: "12 Baru",
      active: currentPath === "/admin/pendaftar",
    },
    {
      name: "Artikel Blog",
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
      badge: "Gel. 1",
      active: currentPath.startsWith("/admin/psb"),
    },
  ];

  const getPageTitle = () => {
    if (currentPath === "/admin") return "Dashboard Overview";
    if (currentPath === "/admin/pendaftar") return "Data Calon Santri (PSB)";
    if (currentPath.startsWith("/admin/psb")) return "Pengaturan Sistem PSB";
    if (currentPath.startsWith("/admin/artikel")) return "Artikel & Warta Pesantren";
    if (currentPath.startsWith("/admin/galeri")) return "Manajemen Galeri Foto";
    return "Panel Admin";
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row antialiased">
      {/* 1. LEFT SIDEBAR (Desktop Only) */}
      <aside className="hidden md:flex w-64 bg-[#111c38] text-white flex-col justify-between shrink-0 min-h-screen sticky top-0 shadow-lg z-30 border-r border-slate-800">
        <div>
          {/* Sidebar Header */}
          <div className="h-16 px-5 flex items-center gap-3 border-b border-slate-800/80 bg-[#0d162d]">
            <div className="relative w-9 h-9 rounded-xl bg-white border border-slate-700/80 flex items-center justify-center shadow-sm overflow-hidden shrink-0 p-1">
              <Image
                src="/images/logo.png"
                alt="Logo PPMH"
                width={36}
                height={36}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm font-bold tracking-tight text-white leading-tight truncate">
                Admin PPMH
              </h1>
              <p className="text-[11px] text-slate-400 font-medium truncate">
                PP Miftahul Huda Nganjuk
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1 mt-2">
            <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Menu Utama
            </p>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                  item.active
                    ? "bg-primary text-white shadow-sm font-bold"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className={`w-3.5 h-3.5 ${item.active ? "text-white" : "text-slate-400"}`}
                />
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-md bg-amber-400/20 text-amber-300 border border-amber-400/30">
                    {item.badge}
                  </span>
                )}
                {item.active && !item.badge && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                )}
              </Link>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-800/80">
              <p className="px-3 pt-1 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Pintasan
              </p>
              <Link
                href="/"
                target="_blank"
                className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/40 text-xs transition-colors"
              >
                <FontAwesomeIcon icon={faGlobe} className="w-3.5 h-3.5 text-blue-400" />
                <span>Lihat Website Publik ↗</span>
              </Link>
            </div>
          </nav>
        </div>

        {/* Sidebar Footer / Logout */}
        <div className="p-3 border-t border-slate-800/80 bg-[#0d162d]/50">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-red-300 hover:text-white hover:bg-red-950/40 transition-colors text-xs font-semibold"
          >
            <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-3.5 h-3.5 text-red-400" />
            <span>Keluar Akun Admin</span>
          </button>
        </div>
      </aside>

      {/* 2. UNIFIED MOBILE TOP BAR (Mobile Only) */}
      <div className="md:hidden bg-[#111c38] text-white px-4 h-14 flex items-center justify-between sticky top-0 z-40 border-b border-slate-800 shadow-sm">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white border border-slate-700/80 flex items-center justify-center overflow-hidden p-1 shrink-0">
            <Image
              src="/images/logo.png"
              alt="Logo PPMH"
              width={28}
              height={28}
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="font-bold text-xs leading-none block">Admin PPMH</span>
            <span className="text-[10px] text-slate-300 leading-tight block mt-0.5">
              {getPageTitle()}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            className="p-1.5 rounded-lg text-slate-300 hover:text-white text-xs"
            title="Lihat Website"
          >
            <FontAwesomeIcon icon={faGlobe} className="w-3.5 h-3.5" />
          </Link>

          <div className="w-7 h-7 rounded-full bg-blue-100 text-primary flex items-center justify-center font-bold text-[11px]">
            AD
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors"
            aria-label="Toggle Menu"
          >
            <FontAwesomeIcon icon={mobileMenuOpen ? faXmark : faBars} className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer / Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111c38] text-white p-3 space-y-1 border-b border-slate-800 animate-in slide-in-from-top-2 fixed inset-x-0 top-14 z-40 shadow-xl max-h-[calc(100vh-56px)] overflow-y-auto">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                item.active ? "bg-primary text-white shadow-xs font-bold" : "text-slate-300 hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon icon={item.icon} className="w-3.5 h-3.5" />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 text-[9px] bg-amber-400 text-black font-bold rounded-md">
                  {item.badge}
                </span>
              )}
            </Link>
          ))}
          <div className="pt-2 mt-2 border-t border-slate-800 flex items-center justify-between px-2">
            <Link
              href="/"
              target="_blank"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-blue-300 hover:text-white py-1 flex items-center gap-1.5"
            >
              <FontAwesomeIcon icon={faGlobe} className="w-3 h-3" />
              <span>Lihat Website Publik ↗</span>
            </Link>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleLogout();
              }}
              className="text-xs text-red-300 hover:text-red-100 font-semibold py-1 flex items-center gap-1.5"
            >
              <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-3 h-3" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      )}

      {/* 3. MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-slate-50 min-h-screen">
        {/* Top Header Bar (Desktop Only) */}
        <header className="hidden md:flex h-16 bg-white border-b border-slate-200/80 px-6 lg:px-8 items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Admin</span>
            <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5 text-slate-400" />
            <span className="text-slate-900 font-bold">{getPageTitle()}</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-700">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Sistem Aktif • TA 2025/2026</span>
            </div>

            <div className="flex items-center gap-3 pl-3 border-l border-slate-200">
              <div className="text-right">
                <p className="text-xs font-bold text-slate-800 leading-tight">Ustadz Admin</p>
                <p className="text-[10px] text-slate-500">Super Administrator</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-100 border border-primary/30 text-primary flex items-center justify-center font-bold text-xs shadow-xs">
                AD
              </div>
            </div>
          </div>
        </header>

        {/* Content Container */}
        <main className="p-3.5 sm:p-6 lg:p-8 flex-1 w-full max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
