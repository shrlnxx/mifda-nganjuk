import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faArrowRight,
  faShieldHalved,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import {
  faWhatsapp,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#0f172a] text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-slate-800/80">
          {/* Col 1: Brand & Institutional Identity (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Logo PPMH Nganjuk"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain drop-shadow-[0_2px_8px_rgba(255,255,255,0.18)]"
                />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white tracking-tight block">
                  Pondok Pesantren Miftahul Huda
                </span>
                <span className="text-xs text-secondary-fixed font-bold tracking-wider uppercase">
                  Yayasan Miftahul Huda Cerme • Nganjuk
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mt-1">
              Lembaga pendidikan Islam salafiyah dengan haluan Ahlussunnah wal Jama&apos;ah yang beralamatkan di Ds. Cerme, Kec. Pace, Kab. Nganjuk, Prov. Jawa Timur. Kode Pos 64472.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 text-slate-200 font-semibold border border-slate-700">
                <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5 text-secondary-fixed" />
                <span>NSP: 510335180029</span>
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 text-slate-200 font-semibold border border-slate-700">
                <span>SK Notaris No. 64 / 2015</span>
              </span>
            </div>
          </div>

          {/* Col 2: Unit Lembaga Pendidikan (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-secondary pl-2.5">
              Unit Pendidikan & Dakwah
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 mt-1">
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-secondary-fixed shrink-0" />
                <span>Pondok Pesantren Salafiyah</span>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-secondary-fixed shrink-0" />
                <span>Madrasah Diniyah Sabilil Muttaqin</span>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-secondary-fixed shrink-0" />
                <span>TPQ Sabilil Muttaqin</span>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-secondary-fixed shrink-0" />
                <Link href="/ra" className="hover:text-secondary-fixed transition-colors">
                  RA Plus Miftahul Huda (Usia Dini)
                </Link>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-secondary-fixed shrink-0" />
                <span>Majelis Taklim Al-Hikam</span>
              </li>
              <li className="flex items-center gap-2">
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-secondary-fixed shrink-0" />
                <span>Majelis Taklim Husnul Wathon</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Navigasi Cepat (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-primary-container pl-2.5">
              Tautan Cepat
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 mt-1">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/profil" className="hover:text-white transition-colors">
                  Profil & Sejarah 1858
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-white transition-colors">
                  Galeri & Fasilitas
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Kabar Berita Ma&apos;had
                </Link>
              </li>
              <li>
                <Link
                  href="/pendaftaran"
                  className="text-secondary-fixed font-bold hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Pendaftaran (PSB)</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/login"
                  className="hover:text-white transition-colors text-xs text-slate-400"
                >
                  Portal Admin
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak Sekretariat (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-l-2 border-secondary pl-2.5">
              Kontak Kami
            </h4>
            <div className="space-y-3 text-xs text-slate-300 mt-1">
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon icon={faWhatsapp} className="w-3.5 h-3.5 text-secondary-fixed shrink-0" />
                <a
                  href="https://wa.me/6281331015036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-mono font-bold"
                >
                  0813-3101-5036
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon icon={faEnvelope} className="w-3.5 h-3.5 text-secondary-fixed shrink-0" />
                <a
                  href="mailto:ponpesmifda123@gmail.com"
                  className="hover:text-white break-all"
                >
                  ponpesmifda123@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 pt-0.5">
                <FontAwesomeIcon icon={faInstagram} className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                <a
                  href="https://instagram.com/ppmh_media"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white font-semibold"
                >
                  @ppmh_media
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {currentYear} Pondok Pesantren Miftahul Huda Nganjuk. Seluruh Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Dikelola dengan</span>
            <FontAwesomeIcon icon={faHeart} className="w-3 h-3 text-red-500 inline mx-0.5" />
            <span>untuk Kemaslahatan Ummat</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
