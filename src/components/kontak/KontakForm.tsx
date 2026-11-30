"use client";

import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCommentDots,
  faPaperPlane,
  faCircleCheck,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

export default function KontakForm() {
  const [formData, setFormData] = useState({
    nama: "",
    wa: "",
    kategori: "psb",
    pesan: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleKirimWA = () => {
    const text = `Assalamu'alaikum Panitia PPMH Nganjuk,%0ANama: ${encodeURIComponent(formData.nama)}%0ANo WA: ${encodeURIComponent(formData.wa)}%0AKategori: ${encodeURIComponent(formData.kategori)}%0APertanyaan: ${encodeURIComponent(formData.pesan)}`;
    window.open(`https://wa.me/6281331015036?text=${text}`, "_blank");
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border border-surface-container shadow-xs">
      <div className="flex items-center gap-2 mb-2">
        <FontAwesomeIcon icon={faCommentDots} className="w-4 h-4 text-primary" />
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Tanya Jawab & Konsultasi
        </span>
      </div>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight">
        Formulir Ajukan Pertanyaan
      </h2>
      <p className="text-sm text-slate-600 mt-1 mb-6">
        Sampaikan pertanyaan seputar pendaftaran santri baru atau kurikulum pondok. Panitia akan segera merespons via WhatsApp.
      </p>

      {submitted ? (
        <div className="p-6 bg-secondary-fixed/40 border border-secondary/20 rounded-2xl flex flex-col items-center text-center gap-3">
          <div className="w-12 h-12 rounded-full bg-secondary text-white flex items-center justify-center">
            <FontAwesomeIcon icon={faCircleCheck} className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Pertanyaan Anda Berhasil Dikirim!
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Terima kasih {formData.nama}. Tim sekretariat Pondok Pesantren Miftahul Huda akan menghubungi nomor WhatsApp Anda sesegera mungkin.
          </p>
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={handleKirimWA}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-secondary text-white text-xs sm:text-sm font-semibold shadow-xs hover:bg-secondary/90 transition-all cursor-pointer"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4" />
              <span>Buka Chat Langsung di WhatsApp</span>
            </button>
            <button
              onClick={() => {
                setSubmitted(false);
                setFormData({ nama: "", wa: "", kategori: "psb", pesan: "" });
              }}
              className="text-xs text-slate-500 underline cursor-pointer"
            >
              Kirim pertanyaan lain
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="nama" className="text-xs font-bold text-slate-800">
                Nama Lengkap <span className="text-red-600">*</span>
              </label>
              <input
                id="nama"
                type="text"
                required
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                placeholder="Contoh: H. Ahmad Fauzi"
                className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="wa" className="text-xs font-bold text-slate-800">
                Nomor WhatsApp Aktif <span className="text-red-600">*</span>
              </label>
              <input
                id="wa"
                type="tel"
                required
                value={formData.wa}
                onChange={(e) => setFormData({ ...formData, wa: e.target.value })}
                placeholder="08123456789"
                className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="kategori" className="text-xs font-bold text-slate-800">
              Kategori Pertanyaan
            </label>
            <select
              id="kategori"
              value={formData.kategori}
              onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all cursor-pointer"
            >
              <option value="psb">Pendaftaran Santri Baru (PSB)</option>
              <option value="madin_tpq">Madrasah Diniyah & TPQ Sabilil Muttaqin</option>
              <option value="ra_plus">RA Plus Miftahul Huda (Pendidikan Anak Usia Dini)</option>
              <option value="sowan">Sowan Masyayikh / Jadwal Kunjungan</option>
              <option value="umum">Informasi Umum Lainnya</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="pesan" className="text-xs font-bold text-slate-800">
              Isi Pertanyaan <span className="text-red-600">*</span>
            </label>
            <textarea
              id="pesan"
              rows={4}
              required
              value={formData.pesan}
              onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
              placeholder="Tuliskan pertanyaan Anda secara detail..."
              className="w-full px-4 py-3 rounded-xl bg-surface border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white font-semibold text-sm shadow-md hover:bg-primary-container transition-all cursor-pointer"
            >
              <span>Kirim Pertanyaan</span>
              <FontAwesomeIcon icon={faPaperPlane} className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={handleKirimWA}
              disabled={!formData.nama || !formData.pesan}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-secondary text-white font-semibold text-sm shadow-sm hover:bg-secondary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4" />
              <span>Kirim via WhatsApp Langsung</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
