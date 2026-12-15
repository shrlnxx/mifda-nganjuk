"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faUser,
  faGraduationCap,
  faChevronRight,
  faHouse,
  faBookOpen,
  faChildren,
  faImages,
  faNewspaper,
  faPhone,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const NAV_LINKS = [
  { name: "Beranda", href: "/", icon: faHouse },
  { name: "Profil", href: "/profil", icon: faBookOpen },
  { name: "RA Plus", href: "/ra", icon: faChildren },
  { name: "Galeri", href: "/galeri", icon: faImages },
  { name: "Kabar Berita", href: "/blog", icon: faNewspaper },
  { name: "Kontak", href: "/kontak", icon: faPhone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const pathname = usePathname();

  // Close mobile drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (!pathname) return href === "/";
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-2xs transition-all">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="h-16 md:h-20 flex items-center justify-between gap-2 sm:gap-4">
            {/* Logo & School Name */}
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-3 group rounded-xl p-0.5 transition-transform hover:scale-[1.01] min-w-0 shrink"
              aria-label="Kembali ke Beranda Pondok Pesantren Miftahul Huda"
            >
              <div className="relative w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center overflow-hidden shrink-0 p-1 group-hover:border-primary/40 group-hover:shadow-xs transition-all">
                {!logoError ? (
                  <Image
                    src="/images/logo.png"
                    alt="Logo Pondok Pesantren Miftahul Huda Nganjuk"
                    width={48}
                    height={48}
                    sizes="(max-width: 640px) 40px, (max-width: 768px) 44px, 48px"
                    className="w-full h-full object-contain"
                    priority
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <div className="w-full h-full rounded-lg bg-primary flex items-center justify-center text-white">
                    <FontAwesomeIcon icon={faGraduationCap} className="w-4 h-4 md:w-5 md:h-5" />
                  </div>
                )}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm xs:text-base md:text-xl font-bold md:font-extrabold tracking-tight text-slate-900 group-hover:text-primary transition-colors leading-tight truncate">
                  Ponpes Miftahul Huda
                </span>
                <span className="text-[9.5px] sm:text-[10.5px] md:text-[11px] font-semibold text-slate-500 uppercase tracking-wider truncate">
                  Cerme • Pace • Nganjuk • Jawa Timur
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-semibold text-slate-600"
              aria-label="Navigasi Utama"
            >
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative py-1.5 transition-colors ${active
                      ? "text-primary font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-primary after:rounded-full"
                      : "hover:text-primary"
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Quick Daftar button on mobile & desktop */}
              <Link
                href="/pendaftaran"
                className="inline-flex items-center justify-center px-3 sm:px-4 md:px-5 py-2 md:py-2.5 rounded-xl bg-primary hover:bg-primary-container text-white font-bold text-xs sm:text-sm shadow-xs transition-all active:scale-[0.98]"
              >
                <span className="hidden xs:inline">Daftar Santri</span>
                <span className="xs:hidden">Daftar</span>
              </Link>

              {/* Admin Login Shortcut (Desktop only) */}
              <Link
                href="/login"
                title="Masuk ke Portal Admin"
                aria-label="Portal Admin"
                className="hidden md:flex w-10 h-10 rounded-xl bg-slate-100 text-slate-700 items-center justify-center hover:bg-primary hover:text-white transition-all ring-1 ring-slate-200"
              >
                <FontAwesomeIcon icon={faUser} className="w-3.5 h-3.5" />
              </Link>

              {/* Mobile Hamburger Toggle Button */}
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={`md:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center border transition-all cursor-pointer ${isOpen
                  ? "bg-slate-100 border-slate-300 text-slate-900"
                  : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                aria-label={isOpen ? "Tutup Menu" : "Buka Menu"}
                aria-expanded={isOpen}
              >
                <FontAwesomeIcon
                  icon={isOpen ? faXmark : faBars}
                  className="w-4 h-4 transition-transform"
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer & Backdrop */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-50 flex flex-col justify-between">
          {/* Backdrop Blur Overlay */}
          <div
            className="fixed inset-0 top-16 bg-slate-900/40 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer Menu Panel */}
          <div className="relative z-10 w-full bg-white border-b border-slate-200 shadow-2xl px-4 pt-3.5 pb-6 flex flex-col gap-3.5 max-h-[calc(100dvh-64px)] overflow-y-auto animate-in slide-in-from-top-3 duration-200">
            {/* Drawer Brand Header */}
            <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 shadow-2xs flex items-center justify-center p-1 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Logo PPMH Nganjuk"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-slate-900 leading-tight truncate">
                  Pondok Pesantren Miftahul Huda
                </span>
                <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider truncate">
                  Cerme, Pace, Nganjuk
                </span>
              </div>
            </div>

            {/* Nav Links with Icons */}
            <nav className="flex flex-col space-y-1" aria-label="Navigasi Menu Mobile">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${active
                      ? "bg-primary-fixed/40 text-primary font-bold"
                      : "text-slate-700 hover:bg-slate-50 hover:text-primary"
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center ${active ? "bg-primary text-white" : "bg-slate-100 text-slate-500"
                          }`}
                      >
                        <FontAwesomeIcon icon={link.icon} className="w-3 h-3" />
                      </div>
                      <span>{link.name}</span>
                    </div>
                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className={`w-2.5 h-2.5 ${active ? "text-primary" : "text-slate-400"}`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Drawer Bottom Actions */}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href="/pendaftaran"
                onClick={() => setIsOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-primary text-white font-bold text-xs sm:text-sm shadow-xs hover:bg-primary-container transition-all active:scale-[0.98]"
              >
                <span>Pendaftaran Santri Baru (PSB)</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 text-slate-700 font-semibold text-xs hover:bg-slate-200 transition-colors"
                >
                  <FontAwesomeIcon icon={faUser} className="w-3 h-3 text-primary" />
                  <span>Portal Admin</span>
                </Link>

                <a
                  href="https://wa.me/6281331015036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-50 text-emerald-700 font-semibold text-xs hover:bg-emerald-100 transition-colors"
                >
                  <FontAwesomeIcon icon={faWhatsapp} className="w-3.5 h-3.5" />
                  <span>Chat Panitia</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
