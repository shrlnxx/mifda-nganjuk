"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faFileLines,
  faReceipt,
  faHeadset,
  faPlus,
  faPenToSquare,
  faTrashCan,
  faFloppyDisk,
  faRotateRight,
  faCircleCheck,
  faCircleExclamation,
  faArrowUpRightFromSquare,
  faXmark,
  faCheck,
  faSliders,
  faBuildingColumns,
  faGraduationCap,
  faClock,
  faShieldHalved,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  getStoredPsbSettings,
  saveStoredPsbSettings,
  resetStoredPsbSettings,
  DEFAULT_PSB_SETTINGS,
} from "@/lib/data/psbSettings";
import { PsbSettings, PsbSyarat, PsbBiayaJenjang } from "@/types";

export default function AdminPsbPage() {
  const [settings, setSettings] = useState<PsbSettings>(DEFAULT_PSB_SETTINGS);
  const [activeTab, setActiveTab] = useState<"periode" | "syarat" | "biaya" | "kontak">("periode");
  const [notification, setNotification] = useState<string | null>(null);

  // Modal State for Syarat
  const [showSyaratModal, setShowSyaratModal] = useState(false);
  const [editingSyarat, setEditingSyarat] = useState<PsbSyarat | null>(null);
  const [syaratJudul, setSyaratJudul] = useState("");
  const [syaratDeskripsi, setSyaratDeskripsi] = useState("");
  const [syaratKategori, setSyaratKategori] = useState<"berkas" | "kriteria" | "tahapan">("berkas");
  const [syaratWajib, setSyaratWajib] = useState(true);

  // Modal State for Biaya
  const [showBiayaModal, setShowBiayaModal] = useState(false);
  const [editingBiaya, setEditingBiaya] = useState<PsbBiayaJenjang | null>(null);
  const [biayaForm, setBiayaForm] = useState<PsbBiayaJenjang>({
    id: "",
    jenjang: "mts",
    jenjangLabel: "",
    pendaftaran: 0,
    infaqGedung: 0,
    seragam: 0,
    kitab: 0,
    sppBulanPertama: 0,
    keterangan: "",
  });

  useEffect(() => {
    setSettings(getStoredPsbSettings());
  }, []);

  const showToast = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Save full settings
  const handleSaveAll = () => {
    saveStoredPsbSettings(settings);
    showToast("Pengaturan sistem PSB berhasil disimpan!");
  };

  // Reset settings
  const handleReset = () => {
    if (confirm("Kembalikan seluruh pengaturan PSB ke setelan default awal?")) {
      const reset = resetStoredPsbSettings();
      setSettings(reset);
      showToast("Pengaturan PSB telah di-reset ke nilai default.");
    }
  };

  // Open Syarat Modal
  const handleOpenCreateSyarat = () => {
    setEditingSyarat(null);
    setSyaratJudul("");
    setSyaratDeskripsi("");
    setSyaratKategori("berkas");
    setSyaratWajib(true);
    setShowSyaratModal(true);
  };

  const handleOpenEditSyarat = (item: PsbSyarat) => {
    setEditingSyarat(item);
    setSyaratJudul(item.judul);
    setSyaratDeskripsi(item.deskripsi);
    setSyaratKategori(item.kategori);
    setSyaratWajib(item.wajib);
    setShowSyaratModal(true);
  };

  const handleSaveSyarat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!syaratJudul.trim()) {
      alert("Harap masukkan nama/judul syarat.");
      return;
    }

    let updatedList: PsbSyarat[];
    if (editingSyarat) {
      updatedList = settings.syaratList.map((s) =>
        s.id === editingSyarat.id
          ? {
              ...s,
              judul: syaratJudul.trim(),
              deskripsi: syaratDeskripsi.trim(),
              kategori: syaratKategori,
              wajib: syaratWajib,
            }
          : s
      );
    } else {
      const newItem: PsbSyarat = {
        id: "s_" + Date.now(),
        judul: syaratJudul.trim(),
        deskripsi: syaratDeskripsi.trim(),
        kategori: syaratKategori,
        wajib: syaratWajib,
      };
      updatedList = [...settings.syaratList, newItem];
    }

    const updatedSettings = { ...settings, syaratList: updatedList };
    setSettings(updatedSettings);
    saveStoredPsbSettings(updatedSettings);
    setShowSyaratModal(false);
    showToast("Syarat pendaftaran berhasil diperbarui!");
  };

  const handleDeleteSyarat = (id: string, judul: string) => {
    if (confirm(`Hapus syarat "${judul}"?`)) {
      const updatedList = settings.syaratList.filter((s) => s.id !== id);
      const updatedSettings = { ...settings, syaratList: updatedList };
      setSettings(updatedSettings);
      saveStoredPsbSettings(updatedSettings);
      showToast("Syarat berhasil dihapus.");
    }
  };

  // Biaya Handlers
  const handleOpenEditBiaya = (item: PsbBiayaJenjang) => {
    setEditingBiaya(item);
    setBiayaForm({ ...item });
    setShowBiayaModal(true);
  };

  const handleSaveBiaya = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedList = settings.biayaList.map((b) =>
      b.id === biayaForm.id ? { ...biayaForm } : b
    );
    const updatedSettings = { ...settings, biayaList: updatedList };
    setSettings(updatedSettings);
    saveStoredPsbSettings(updatedSettings);
    setShowBiayaModal(false);
    showToast(`Rincian infaq ${biayaForm.jenjangLabel} berhasil diperbarui!`);
  };

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const kuotaPercentage = Math.min(
    100,
    Math.round((settings.kuotaTerisi / (settings.kuotaTotal || 1)) * 100)
  );

  return (
    <div className="w-full flex flex-col gap-4 sm:gap-6">
      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2">
          <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* 1. Header Toolbar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                Pengaturan Sistem Penerimaan Santri Baru (PSB)
              </h1>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  settings.statusPsb === "buka"
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : settings.statusPsb === "segera"
                    ? "bg-amber-50 text-amber-700 border border-amber-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {settings.statusPsb === "buka"
                  ? "Pendaftaran Dibuka"
                  : settings.statusPsb === "segera"
                  ? "Segera Dibuka"
                  : "Pendaftaran Ditutup"}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Kelola periode gelombang, kuota santri, butir persyaratan berkas, infaq pendidikan, dan kontak panitia
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
            <Link
              href="/pendaftaran"
              target="_blank"
              className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-semibold text-xs transition-colors flex items-center gap-1.5"
              title="Lihat Formulir Pendaftaran Publik"
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3 text-slate-400" />
              <span>Halaman Publik</span>
            </Link>

            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 text-xs transition-colors"
              title="Kembalikan ke Default"
            >
              <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={handleSaveAll}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-white font-semibold text-xs shadow-xs transition-all active:scale-[0.98]"
            >
              <FontAwesomeIcon icon={faFloppyDisk} className="w-3.5 h-3.5" />
              <span>Simpan Pengaturan</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 border-t border-slate-100 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab("periode")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "periode"
                ? "bg-primary text-white shadow-xs font-bold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <FontAwesomeIcon icon={faCalendarCheck} className="w-3.5 h-3.5" />
            <span>Periode & Kuota</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("syarat")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "syarat"
                ? "bg-primary text-white shadow-xs font-bold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
            <span>Syarat & Berkas ({settings.syaratList.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("biaya")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "biaya"
                ? "bg-primary text-white shadow-xs font-bold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <FontAwesomeIcon icon={faReceipt} className="w-3.5 h-3.5" />
            <span>Infaq & Biaya Jenjang</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("kontak")}
            className={`px-3.5 py-2 rounded-xl flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === "kontak"
                ? "bg-primary text-white shadow-xs font-bold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
          >
            <FontAwesomeIcon icon={faHeadset} className="w-3.5 h-3.5" />
            <span>Hotline & Rekening</span>
          </button>
        </div>
      </div>

      {/* 2. TAB CONTENT: PERIODE & GELOMBANG */}
      {activeTab === "periode" && (
        <div className="flex flex-col gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  Status & Periode Pendaftaran Aktif
                </h3>
                <p className="text-xs text-slate-500">
                  Tentukan apakah formulir pendaftaran daring dapat diisi oleh calon santri
                </p>
              </div>

              {/* Status Switcher Buttons */}
              <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setSettings({ ...settings, statusPsb: "buka" })}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    settings.statusPsb === "buka"
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Buka
                </button>
                <button
                  type="button"
                  onClick={() => setSettings({ ...settings, statusPsb: "segera" })}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    settings.statusPsb === "segera"
                      ? "bg-amber-500 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Segera
                </button>
                <button
                  type="button"
                  onClick={() => setSettings({ ...settings, statusPsb: "tutup" })}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    settings.statusPsb === "tutup"
                      ? "bg-red-600 text-white shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Tutup
                </button>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Tahun Ajaran</label>
                <input
                  type="text"
                  value={settings.tahunAjaran}
                  onChange={(e) => setSettings({ ...settings, tahunAjaran: e.target.value })}
                  placeholder="2025/2026"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Nama Gelombang</label>
                <input
                  type="text"
                  value={settings.gelombangAktif}
                  onChange={(e) => setSettings({ ...settings, gelombangAktif: e.target.value })}
                  placeholder="Gelombang 1"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Tanggal Dibuka</label>
                <input
                  type="date"
                  value={settings.tanggalBuka}
                  onChange={(e) => setSettings({ ...settings, tanggalBuka: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Tanggal Ditutup</label>
                <input
                  type="date"
                  value={settings.tanggalTutup}
                  onChange={(e) => setSettings({ ...settings, tanggalTutup: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Kuota Section with Live Progress */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faUsers} className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-bold text-slate-800">
                    Kapasitas & Kuota Santri Baru
                  </span>
                </div>
                <span className="text-xs font-bold text-primary">
                  {settings.kuotaTerisi} dari {settings.kuotaTotal} Santri Terisi ({kuotaPercentage}%)
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-full rounded-full transition-all duration-500"
                  style={{ width: `${kuotaPercentage}%` }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-600">Total Kuota Daya Tampung</label>
                  <input
                    type="number"
                    min={1}
                    value={settings.kuotaTotal}
                    onChange={(e) =>
                      setSettings({ ...settings, kuotaTotal: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[11px] font-bold text-slate-600">Santri Terverifikasi Diterima</label>
                  <input
                    type="number"
                    min={0}
                    value={settings.kuotaTerisi}
                    onChange={(e) =>
                      setSettings({ ...settings, kuotaTerisi: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Catatan Gelombang */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-slate-700">
                Pesan Khusus / Keistimewaan Gelombang Ini
              </label>
              <textarea
                rows={3}
                value={settings.catatanGelombang}
                onChange={(e) => setSettings({ ...settings, catatanGelombang: e.target.value })}
                placeholder="Misal: Prioritas penempatan asrama dan keringanan biaya masuk..."
                className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* 3. TAB CONTENT: SYARAT & BERKAS */}
      {activeTab === "syarat" && (
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                Daftar Persyaratan Pendaftaran Santri
              </h3>
              <p className="text-xs text-slate-500">
                Atur berkas pindaian yang harus diunggah calon santri serta kriteria seleksi masuk
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenCreateSyarat}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-container text-white font-semibold text-xs shadow-xs transition-all active:scale-[0.98] self-start sm:self-auto"
            >
              <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
              <span>Tambah Butir Syarat</span>
            </button>
          </div>

          {/* List of Syarat */}
          <div className="flex flex-col divide-y divide-slate-100">
            {settings.syaratList.map((item, index) => (
              <div
                key={item.id}
                className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group hover:bg-slate-50/60 px-2 rounded-xl transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-xs text-slate-900">
                        {item.judul}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          item.wajib
                            ? "bg-red-50 text-red-600 border border-red-200"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {item.wajib ? "Wajib" : "Opsional"}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-primary text-[10px] font-semibold uppercase tracking-wider">
                        {item.kategori === "berkas"
                          ? "Dokumen Berkas"
                          : item.kategori === "kriteria"
                          ? "Kriteria Santri"
                          : "Tahapan Seleksi"}
                      </span>
                    </div>
                    {item.deskripsi && (
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.deskripsi}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 self-end sm:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => handleOpenEditSyarat(item)}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-primary text-xs font-semibold transition-colors flex items-center gap-1"
                  >
                    <FontAwesomeIcon icon={faPenToSquare} className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteSyarat(item.id, item.judul)}
                    className="p-1 px-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold transition-colors"
                    title="Hapus Syarat"
                  >
                    <FontAwesomeIcon icon={faTrashCan} className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. TAB CONTENT: INFAQ & BIAYA PER JENJANG */}
      {activeTab === "biaya" && (
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col gap-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Rincian Infaq & Biaya Pendaftaran per Jenjang
            </h3>
            <p className="text-xs text-slate-500">
              Kelola nominal infaq pengembangan, seragam, paket kitab, dan SPP bulan pertama
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {settings.biayaList.map((item) => {
              const total =
                item.pendaftaran +
                item.infaqGedung +
                item.seragam +
                item.kitab +
                item.sppBulanPertama;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 p-4 bg-slate-50/50 hover:border-primary/40 transition-all flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FontAwesomeIcon icon={faGraduationCap} className="w-4 h-4 text-primary" />
                        <h4 className="font-bold text-sm text-slate-900">
                          {item.jenjangLabel}
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenEditBiaya(item)}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:border-primary text-primary text-xs font-bold transition-all shadow-2xs flex items-center gap-1"
                      >
                        <FontAwesomeIcon icon={faPenToSquare} className="w-3 h-3" />
                        <span>Edit Biaya</span>
                      </button>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 rounded-xl bg-white border border-slate-100">
                        <span className="text-[10px] text-slate-400 block">Formulir / Pendaftaran</span>
                        <span className="font-bold text-slate-800">{formatRupiah(item.pendaftaran)}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white border border-slate-100">
                        <span className="text-[10px] text-slate-400 block">Infaq Gedung / Asrama</span>
                        <span className="font-bold text-slate-800">{formatRupiah(item.infaqGedung)}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white border border-slate-100">
                        <span className="text-[10px] text-slate-400 block">Paket Seragam & Atribut</span>
                        <span className="font-bold text-slate-800">{formatRupiah(item.seragam)}</span>
                      </div>
                      <div className="p-2 rounded-xl bg-white border border-slate-100">
                        <span className="text-[10px] text-slate-400 block">Kitab Kuning / Mushaf</span>
                        <span className="font-bold text-slate-800">{formatRupiah(item.kitab)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">
                        Total Estimasi Masuk
                      </span>
                      <span className="text-base font-extrabold text-primary">
                        {formatRupiah(total)}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 max-w-[200px] text-right line-clamp-1">
                      {item.keterangan}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. TAB CONTENT: KONTAK & REKENING RESMI */}
      {activeTab === "kontak" && (
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col gap-5">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Hotline Panitia & Rekening Transfer Resmi
            </h3>
            <p className="text-xs text-slate-500">
              Informasi ini langsung terhubung dengan nomor WhatsApp handoff dan konfirmasi pembayaran pendaftar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Kolom Kiri: WhatsApp Hotline */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col gap-3.5">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faWhatsapp} className="w-4 h-4 text-emerald-600" />
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Kontak WhatsApp Panitia PSB
                </h4>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Nomor WhatsApp Panitia</label>
                <input
                  type="text"
                  value={settings.hotlineWa}
                  onChange={(e) => setSettings({ ...settings, hotlineWa: e.target.value })}
                  placeholder="081331015036"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <span className="text-[10px] text-slate-400">
                  Gunakan format angka langsung (contoh: 081331015036)
                </span>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Penanggung Jawab / Nama Kontak</label>
                <input
                  type="text"
                  value={settings.hotlineNama}
                  onChange={(e) => setSettings({ ...settings, hotlineNama: e.target.value })}
                  placeholder="Ustadz H. Ahmad Ridwan (Ketua PSB)"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Jam Layanan Pelayanan</label>
                <input
                  type="text"
                  value={settings.jamPelayanan}
                  onChange={(e) => setSettings({ ...settings, jamPelayanan: e.target.value })}
                  placeholder="Senin - Ahad (Pukul 08.00 - 16.30 WIB)"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Kolom Kanan: Rekening Bank */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col gap-3.5">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faBuildingColumns} className="w-4 h-4 text-primary" />
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Rekening Bank Pembayaran Infaq
                </h4>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Nama Bank</label>
                <input
                  type="text"
                  value={settings.bankNama}
                  onChange={(e) => setSettings({ ...settings, bankNama: e.target.value })}
                  placeholder="Bank Syariah Indonesia (BSI)"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Nomor Rekening</label>
                <input
                  type="text"
                  value={settings.bankRekening}
                  onChange={(e) => setSettings({ ...settings, bankRekening: e.target.value })}
                  placeholder="7123-4567-89"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Atas Nama Rekening</label>
                <input
                  type="text"
                  value={settings.bankAtasNama}
                  onChange={(e) => setSettings({ ...settings, bankAtasNama: e.target.value })}
                  placeholder="Yayasan Pondok Pesantren Miftahul Huda Cerme"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-bold text-slate-700">
              Alamat Lengkap Sekretariat PSB (Tatap Muka)
            </label>
            <input
              type="text"
              value={settings.alamatSekretariat}
              onChange={(e) => setSettings({ ...settings, alamatSekretariat: e.target.value })}
              placeholder="Kantor Pusat PSB, Jl. Pesantren No. 01, Cerme Barat, Pace, Nganjuk Jawa Timur 64472"
              className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>
      )}

      {/* MODAL EDIT / TAMBAH SYARAT */}
      {showSyaratModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowSyaratModal(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 flex flex-col gap-4 shadow-xl border border-slate-200 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">
                {editingSyarat ? "Edit Butir Syarat" : "Tambah Butir Syarat Baru"}
              </h3>
              <button
                type="button"
                onClick={() => setShowSyaratModal(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
              </button>
            </div>

            <form onSubmit={handleSaveSyarat} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">
                  Nama / Judul Syarat <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={syaratJudul}
                  onChange={(e) => setSyaratJudul(e.target.value)}
                  placeholder="Contoh: Surat Keterangan Lulus (SKL)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Kategori</label>
                  <select
                    value={syaratKategori}
                    onChange={(e) =>
                      setSyaratKategori(e.target.value as "berkas" | "kriteria" | "tahapan")
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary"
                  >
                    <option value="berkas">Dokumen Berkas</option>
                    <option value="kriteria">Kriteria Santri</option>
                    <option value="tahapan">Tahapan Seleksi</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Status Kewajiban</label>
                  <button
                    type="button"
                    onClick={() => setSyaratWajib(!syaratWajib)}
                    className={`w-full h-[38px] px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      syaratWajib
                        ? "bg-red-50 border-red-300 text-red-700"
                        : "bg-slate-100 border-slate-300 text-slate-600"
                    }`}
                  >
                    <span>{syaratWajib ? "Wajib Dipenuhi" : "Opsional"}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">
                  Deskripsi / Petunjuk Pengumpulan
                </label>
                <textarea
                  rows={3}
                  value={syaratDeskripsi}
                  onChange={(e) => setSyaratDeskripsi(e.target.value)}
                  placeholder="Jelaskan detail fotokopi, format, atau ketentuan berkas..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowSyaratModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-container shadow-xs"
                >
                  <span>{editingSyarat ? "Perbarui" : "Tambahkan"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDIT BIAYA JENJANG */}
      {showBiayaModal && editingBiaya && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setShowBiayaModal(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full p-4 sm:p-6 flex flex-col gap-4 shadow-xl border border-slate-200 max-h-[92vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Edit Biaya: {biayaForm.jenjangLabel}
                </h3>
                <p className="text-[11px] text-slate-500">
                  Masukkan besaran infaq pendaftaran calon santri baru
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBiayaModal(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-400"
              >
                <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
              </button>
            </div>

            <form onSubmit={handleSaveBiaya} className="flex flex-col gap-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Biaya Formulir / Pendaftaran</label>
                  <input
                    type="number"
                    min={0}
                    value={biayaForm.pendaftaran}
                    onChange={(e) =>
                      setBiayaForm({ ...biayaForm, pendaftaran: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Infaq Gedung / Sarana</label>
                  <input
                    type="number"
                    min={0}
                    value={biayaForm.infaqGedung}
                    onChange={(e) =>
                      setBiayaForm({ ...biayaForm, infaqGedung: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Seragam & Atribut Santri</label>
                  <input
                    type="number"
                    min={0}
                    value={biayaForm.seragam}
                    onChange={(e) =>
                      setBiayaForm({ ...biayaForm, seragam: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-slate-700">Kitab Kuning / Mushaf</label>
                  <input
                    type="number"
                    min={0}
                    value={biayaForm.kitab}
                    onChange={(e) =>
                      setBiayaForm({ ...biayaForm, kitab: Number(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">SPP / Iuran Bulan Pertama</label>
                <input
                  type="number"
                  min={0}
                  value={biayaForm.sppBulanPertama}
                  onChange={(e) =>
                    setBiayaForm({ ...biayaForm, sppBulanPertama: Number(e.target.value) || 0 })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-700">Keterangan / Fasilitas Termasuk</label>
                <textarea
                  rows={2}
                  value={biayaForm.keterangan}
                  onChange={(e) => setBiayaForm({ ...biayaForm, keterangan: e.target.value })}
                  placeholder="Misal: Termasuk kasur asrama, lemari, seragam batik..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                />
              </div>

              <div className="p-3 bg-blue-50 rounded-xl border border-blue-200 flex items-center justify-between">
                <span className="text-xs font-bold text-primary">Total Perhitungan:</span>
                <span className="text-sm font-extrabold text-primary font-mono">
                  {formatRupiah(
                    biayaForm.pendaftaran +
                      biayaForm.infaqGedung +
                      biayaForm.seragam +
                      biayaForm.kitab +
                      biayaForm.sppBulanPertama
                  )}
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowBiayaModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-container shadow-xs"
                >
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

