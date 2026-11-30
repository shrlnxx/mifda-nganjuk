import React from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faPhone,
  faEnvelope,
  faLocationDot,
  faClock,
  faShieldHalved,
  faBuilding,
  faUserCheck,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";
import {
  faWhatsapp,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import KontakForm from "@/components/kontak/KontakForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hubungi Kami & Saluran Resmi | Pondok Pesantren Miftahul Huda",
  description:
    "Saluran komunikasi resmi, hotline WhatsApp pendaftaran, sekretariat yayasan, serta alamat lengkap Pondok Pesantren Miftahul Huda di Cerme, Pace, Nganjuk Jawa Timur.",
};

export default function KontakPage() {
  return (
    <div className="w-full flex flex-col bg-surface min-h-screen">
      {/* 1. Header & Breadcrumb */}
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface py-14 sm:py-16 border-b border-surface-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5 text-slate-400" />
            <span className="text-primary font-bold">Kontak & Sekretariat</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider self-start ring-1 ring-primary/20">
                <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5" />
                <span>Saluran Komunikasi Resmi</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight">
                Hubungi Panitia & Sekretariat
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">
                Kami siap memberikan panduan pendaftaran santri baru, informasi kurikulum madrasah, sowan masyayikh, serta tata cara berkunjung ke kompleks pesantren.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Saluran Komunikasi Matrix (4 Cards) */}
      <section className="w-full py-12 lg:py-16 px-4 sm:px-6 lg:px-8 bg-surface-container-low/70 border-b border-surface-container">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Card 1: Sekretariat */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div className="flex flex-col gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                  <FontAwesomeIcon icon={faBuilding} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                    Kantor Pusat Yayasan
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    Sekretariat Pesantren
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dsn. Ngaglik, Cerme Barat, RT 003 / RW 005, Ds. Cerme, Kec. Pace, Kab. Nganjuk, Jawa Timur 64472.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-container flex items-center gap-2 text-slate-500 text-xs">
                <FontAwesomeIcon icon={faClock} className="w-3.5 h-3.5 text-secondary" />
                <span>Senin - Sabtu: 08.00 - 16.00</span>
              </div>
            </div>

            {/* Card 2: WhatsApp Hotline */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-xs hover:shadow-md transition-all flex flex-col justify-between ring-1 ring-secondary/20">
              <div className="flex flex-col gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
                  <FontAwesomeIcon icon={faWhatsapp} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
                    Layanan Respons Cepat
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    WhatsApp Hotline
                  </h3>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between bg-surface-container-low px-2.5 py-1.5 rounded-lg">
                    <span className="text-slate-600 font-medium">PSB / Yayasan:</span>
                    <a
                      href="https://wa.me/6281331015036"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-primary font-bold hover:underline"
                    >
                      0813-3101-5036
                    </a>
                  </div>
                  <div className="flex items-center justify-between bg-surface-container-low px-2.5 py-1.5 rounded-lg">
                    <span className="text-slate-600 font-medium">Ponpes & RA:</span>
                    <a
                      href="https://wa.me/6285755240349"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-primary font-bold hover:underline"
                    >
                      0857-5524-0349
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-2">
                <a
                  href="https://wa.me/6281331015036"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-secondary text-white text-xs font-semibold hover:bg-secondary/90 transition-colors shadow-xs"
                >
                  <FontAwesomeIcon icon={faWhatsapp} className="w-3.5 h-3.5" />
                  <span>Chat WhatsApp Langsung</span>
                </a>
              </div>
            </div>

            {/* Card 3: Surel & Medsos */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div className="flex flex-col gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary">
                  <FontAwesomeIcon icon={faEnvelope} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-primary uppercase tracking-wider">
                    Surat Elektronik & Medsos
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    Email & Instagram
                  </h3>
                </div>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-slate-500 block">Email Resmi:</span>
                    <a
                      href="mailto:ponpesmifda123@gmail.com"
                      className="text-primary font-medium hover:underline break-all"
                    >
                      ponpesmifda123@gmail.com
                    </a>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Instagram Media:</span>
                    <a
                      href="https://instagram.com/ppmh_media"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pink-600 font-semibold hover:underline flex items-center gap-1.5"
                    >
                      <FontAwesomeIcon icon={faInstagram} className="w-3.5 h-3.5" />
                      <span>@ppmh_media</span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-container flex items-center gap-2 text-slate-500 text-xs">
                <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5 text-primary" />
                <span>Kanal Resmi Terverifikasi</span>
              </div>
            </div>

            {/* Card 4: Sowan & Kunjungan */}
            <div className="bg-surface-container-lowest p-6 rounded-2xl border border-surface-container shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div className="flex flex-col gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-slate-700">
                  <FontAwesomeIcon icon={faUserCheck} className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                    Adab & Waktu
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">
                    Sowan & Sambangan
                  </h3>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Besukan santri dibuka setiap hari Ahad (08.00 - 17.00 WIB). Untuk sowan Masyayikh, mohon konfirmasi melalui WhatsApp minimal H-1.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-surface-container flex items-center gap-2 text-secondary text-xs font-semibold">
                <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5" />
                <span>Berbusana Rapi & Menutup Aurat</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Form Pertanyaan & Peta Lokasi */}
      <section className="w-full py-14 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Interactive Form (7 cols) */}
          <div className="lg:col-span-7">
            <KontakForm />
          </div>

          {/* Right: Location & Direction (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-7 border border-surface-container shadow-xs flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0">
                  <FontAwesomeIcon icon={faCompass} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">
                    Petunjuk Arah & Transportasi
                  </h3>
                  <p className="text-xs text-slate-500">
                    Kawasan Sejuk Desa Cerme, Kec. Pace, Nganjuk
                  </p>
                </div>
              </div>

              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <div className="p-3 bg-surface-container-low rounded-xl">
                  <strong className="text-slate-800 block mb-1">Dari Stasiun Nganjuk / Alun-alun:</strong>
                  Berjarak sekitar 15 km ke arah selatan menuju Kecamatan Pace. Lewati Pasar Pace kemudian belok ke arah Desa Cerme Barat (Dusun Ngaglik).
                </div>

                <div className="p-3 bg-surface-container-low rounded-xl">
                  <strong className="text-slate-800 block mb-1">Dari Arah Kediri:</strong>
                  Dapat ditempuh via Grogol - Tarokan - Pace. Akses jalan beraspal halus dan dapat dilalui kendaraan roda dua, mobil pribadi, hingga bus rombongan ziarah.
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://maps.google.com/?q=Pondok+Pesantren+Miftahul+Huda+Cerme+Pace+Nganjuk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-primary text-white font-semibold text-xs sm:text-sm shadow-xs hover:bg-primary-container transition-all"
                >
                  <FontAwesomeIcon icon={faLocationDot} className="w-4 h-4" />
                  <span>Buka di Google Maps Navigasi</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
