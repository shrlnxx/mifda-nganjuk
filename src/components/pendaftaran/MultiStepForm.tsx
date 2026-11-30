"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faUsers,
  faUpload,
  faArrowRight,
  faArrowLeft,
  faCheck,
  faCircleExclamation,
  faFileLines,
  faCamera,
  faCircleCheck,
  faLock,
  faCircleInfo,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
import { createClient } from "@/lib/supabase/client";
import {
  addStoredPendaftar,
  JENJANG_LABELS,
  PendaftarItem,
} from "@/lib/data/pendaftar";
import {
  getStoredPsbSettings,
  saveStoredPsbSettings,
} from "@/lib/data/psbSettings";

export interface FormState {
  // Step 1: Santri
  nama_lengkap: string;
  nik: string;
  jenis_kelamin: "L" | "P";
  tempat_lahir: string;
  tanggal_lahir: string;
  jenjang: string;
  asal_sekolah: string;
  wa_santri: string;

  // Step 2: Wali
  nama_wali: string;
  hubungan_wali: string;
  pekerjaan_wali: string;
  wa_wali: string;
  alamat_lengkap: string;

  // Step 3: Berkas
  kkFileName?: string;
  aktaFileName?: string;
  fotoFileName?: string;
}

export default function MultiStepForm() {
  const router = useRouter();
  const formTopRef = useRef<HTMLDivElement>(null);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [canSubmit, setCanSubmit] = useState(false); // Safeguard against double-click submit skipping step 3

  // File Objects for Supabase Storage Upload
  const [kkFile, setKkFile] = useState<File | null>(null);
  const [aktaFile, setAktaFile] = useState<File | null>(null);
  const [fotoFile, setFotoFile] = useState<File | null>(null);

  // Base64 Data URLs for Instant Local Preview & Offline Storage Persistence
  const [fotoPreview, setFotoPreview] = useState<string | null>(null);
  const [kkDataUrl, setKkDataUrl] = useState<string | null>(null);
  const [aktaDataUrl, setAktaDataUrl] = useState<string | null>(null);

  const [formData, setFormData] = useState<FormState>({
    nama_lengkap: "",
    nik: "",
    jenis_kelamin: "L",
    tempat_lahir: "",
    tanggal_lahir: "",
    jenjang: "pondok",
    asal_sekolah: "",
    wa_santri: "",
    nama_wali: "",
    hubungan_wali: "Ayah Kandung",
    pekerjaan_wali: "",
    wa_wali: "",
    alamat_lengkap: "",
    kkFileName: "",
    aktaFileName: "",
    fotoFileName: "",
  });

  // Delay submit readiness on entering Step 3 to prevent accidental double-click skip
  useEffect(() => {
    if (step === 3) {
      setCanSubmit(false);
      const timer = setTimeout(() => {
        setCanSubmit(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setCanSubmit(false);
    }
  }, [step]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: "kk" | "akta" | "foto"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      if (field === "kk") {
        setKkFile(file);
        setKkDataUrl(result);
        setFormData((prev) => ({ ...prev, kkFileName: file.name }));
      } else if (field === "akta") {
        setAktaFile(file);
        setAktaDataUrl(result);
        setFormData((prev) => ({ ...prev, aktaFileName: file.name }));
      } else if (field === "foto") {
        setFotoFile(file);
        setFotoPreview(result);
        setFormData((prev) => ({ ...prev, fotoFileName: file.name }));
      }
    };
    reader.readAsDataURL(file);
  };

  const validateStep1 = () => {
    const errs: Record<string, string> = {};
    if (!formData.nama_lengkap.trim()) {
      errs.nama_lengkap = "Nama lengkap santri wajib diisi.";
    }
    if (!formData.nik.trim() || formData.nik.length !== 16) {
      errs.nik = "NIK harus terdiri dari 16 digit angka sesuai KK/KIA.";
    }
    if (!formData.tempat_lahir.trim()) {
      errs.tempat_lahir = "Tempat lahir wajib diisi.";
    }
    if (!formData.tanggal_lahir) {
      errs.tanggal_lahir = "Tanggal lahir wajib diisi.";
    }
    if (!formData.jenjang) {
      errs.jenjang = "Pilih salah satu jenjang pendidikan.";
    }
    if (!formData.asal_sekolah.trim()) {
      errs.asal_sekolah = "Asal sekolah sebelumnya wajib diisi.";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.nama_wali.trim()) {
      errs.nama_wali = "Nama orang tua/wali wajib diisi.";
    }
    if (!formData.pekerjaan_wali.trim()) {
      errs.pekerjaan_wali = "Pekerjaan orang tua/wali wajib diisi.";
    }
    if (!formData.wa_wali.trim() || formData.wa_wali.length < 10) {
      errs.wa_wali = "Nomor WhatsApp wali aktif wajib diisi (minimal 10 digit).";
    }
    if (!formData.alamat_lengkap.trim() || formData.alamat_lengkap.length < 10) {
      errs.alamat_lengkap = "Alamat domisili lengkap wajib diisi (RT/RW, Desa, Kec, Kab).";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (step === 1) {
      if (validateStep1()) {
        setStep(2);
        formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else if (step === 2) {
      if (validateStep2()) {
        setStep(3);
        formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handlePrev = () => {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
    formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Critical Bug Fix: Prevent submitting if user has NOT reached step 3
    if (step !== 3) {
      handleNext();
      return;
    }

    if (!canSubmit) {
      return;
    }

    setIsSubmitting(true);

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const nomorResi = `MH-2026-${randomSuffix}`;

    let berkas_kk_url = "";
    let berkas_akta_url = "";
    let berkas_foto_url = "";

    // Upload to Supabase Storage if credentials are configured
    try {
      const supabase = createClient();
      if (supabase) {
        if (kkFile) {
          const path = `kk/${nomorResi}-${kkFile.name}`;
          const { data: uploadData } = await supabase.storage
            .from("berkas-santri")
            .upload(path, kkFile, { upsert: true });
          if (uploadData) {
            const { data: urlData } = supabase.storage
              .from("berkas-santri")
              .getPublicUrl(path);
            berkas_kk_url = urlData.publicUrl;
          }
        }

        if (aktaFile) {
          const path = `akta/${nomorResi}-${aktaFile.name}`;
          const { data: uploadData } = await supabase.storage
            .from("berkas-santri")
            .upload(path, aktaFile, { upsert: true });
          if (uploadData) {
            const { data: urlData } = supabase.storage
              .from("berkas-santri")
              .getPublicUrl(path);
            berkas_akta_url = urlData.publicUrl;
          }
        }

        if (fotoFile) {
          const path = `foto/${nomorResi}-${fotoFile.name}`;
          const { data: uploadData } = await supabase.storage
            .from("berkas-santri")
            .upload(path, fotoFile, { upsert: true });
          if (uploadData) {
            const { data: urlData } = supabase.storage
              .from("berkas-santri")
              .getPublicUrl(path);
            berkas_foto_url = urlData.publicUrl;
          }
        }

        // Insert row into Supabase 'pendaftar' table
        await supabase.from("pendaftar").insert({
          nomor_resi: nomorResi,
          nama_lengkap: formData.nama_lengkap,
          nik: formData.nik,
          jenis_kelamin: formData.jenis_kelamin,
          tempat_lahir: formData.tempat_lahir,
          tanggal_lahir: formData.tanggal_lahir,
          jenjang: formData.jenjang,
          asal_sekolah: formData.asal_sekolah,
          wa_santri: formData.wa_santri || null,
          nama_wali: formData.nama_wali,
          hubungan_wali: formData.hubungan_wali,
          pekerjaan_wali: formData.pekerjaan_wali,
          wa_wali: formData.wa_wali,
          alamat_lengkap: formData.alamat_lengkap,
          berkas_kk_url: berkas_kk_url || null,
          berkas_akta_url: berkas_akta_url || null,
          berkas_foto_url: berkas_foto_url || null,
          status: "pending",
        });
      }
    } catch (err) {
      console.warn("Supabase integration fallback to local storage:", err);
    }

    // SIMPAN KE STORE LIST PENDAFTAR ADMIN (Realtime Synchronization)
    const newPendaftar: PendaftarItem = {
      id: `p-${Date.now()}`,
      nomor_resi: nomorResi,
      nama_lengkap: formData.nama_lengkap,
      nik: formData.nik,
      jenis_kelamin: formData.jenis_kelamin,
      tempat_lahir: formData.tempat_lahir,
      tanggal_lahir: formData.tanggal_lahir,
      jenjang: formData.jenjang,
      jenjangLabel: JENJANG_LABELS[formData.jenjang] || formData.jenjang,
      asal_sekolah: formData.asal_sekolah,
      nama_wali: formData.nama_wali,
      hubungan_wali: formData.hubungan_wali,
      pekerjaan_wali: formData.pekerjaan_wali,
      wa_wali: formData.wa_wali,
      wa_santri: formData.wa_santri || undefined,
      alamat_lengkap: formData.alamat_lengkap,
      berkas_kk_url: berkas_kk_url || kkDataUrl || undefined,
      berkas_akta_url: berkas_akta_url || aktaDataUrl || undefined,
      berkas_foto_url: berkas_foto_url || fotoPreview || undefined,
      status: "pending",
      created_at: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    addStoredPendaftar(newPendaftar);

    // SIMPAN DATA RESI UNTUK HALAMAN SUKSES
    const submissionPayload = {
      ...formData,
      ...newPendaftar,
      tanggal_daftar: new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    try {
      localStorage.setItem("mifda_psb_resi", JSON.stringify(submissionPayload));
    } catch {
      // fallback
    }

    // UPDATE KUOTA TERISI PSB
    try {
      const psb = getStoredPsbSettings();
      saveStoredPsbSettings({
        ...psb,
        kuotaTerisi: (psb.kuotaTerisi || 0) + 1,
      });
    } catch {
      // ignore
    }

    setIsSubmitting(false);
    router.push(`/pendaftaran/sukses?resi=${nomorResi}`);
  };

  return (
    <div
      ref={formTopRef}
      className="w-full bg-surface-container-lowest rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-surface-container relative overflow-hidden"
    >
      {/* Step Indicator Progress Bar */}
      <div className="relative w-full mb-10 pb-2">
        <div className="absolute top-5 left-[16.6%] right-[16.6%] h-1 bg-surface-container -translate-y-1/2 rounded-full z-0 overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
            style={{
              width: step === 1 ? "0%" : step === 2 ? "50%" : "100%",
            }}
          />
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2">
          {/* Step 1 Indicator */}
          <button
            type="button"
            onClick={() => {
              if (step > 1) {
                setStep(1);
                formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="flex flex-col items-center text-center cursor-pointer group focus:outline-none"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-all ${
                step >= 1
                  ? "bg-primary text-white ring-4 ring-primary-fixed"
                  : "bg-surface-container text-slate-500"
              }`}
            >
              {step > 1 ? <FontAwesomeIcon icon={faCheck} className="w-4 h-4" /> : 1}
            </div>
            <span
              className={`mt-2.5 text-xs sm:text-sm font-bold ${
                step === 1 ? "text-primary" : "text-slate-700"
              }`}
            >
              Data Santri
            </span>
            <span className="hidden sm:inline text-[11px] font-medium text-slate-400 uppercase mt-0.5">
              Identitas Diri
            </span>
          </button>

          {/* Step 2 Indicator */}
          <button
            type="button"
            onClick={() => {
              if (step === 1 && validateStep1()) {
                setStep(2);
                formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              } else if (step === 3) {
                setStep(2);
                formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="flex flex-col items-center text-center cursor-pointer group focus:outline-none"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-all ${
                step >= 2
                  ? "bg-primary text-white ring-4 ring-primary-fixed"
                  : "bg-surface-container text-slate-500"
              }`}
            >
              {step > 2 ? <FontAwesomeIcon icon={faCheck} className="w-4 h-4" /> : 2}
            </div>
            <span
              className={`mt-2.5 text-xs sm:text-sm font-bold ${
                step === 2 ? "text-primary" : "text-slate-700"
              }`}
            >
              Data Wali
            </span>
            <span className="hidden sm:inline text-[11px] font-medium text-slate-400 uppercase mt-0.5">
              Orang Tua / Wali
            </span>
          </button>

          {/* Step 3 Indicator */}
          <button
            type="button"
            onClick={() => {
              if (validateStep1() && validateStep2()) {
                setStep(3);
                formTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="flex flex-col items-center text-center cursor-pointer group focus:outline-none"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-all ${
                step === 3
                  ? "bg-primary text-white ring-4 ring-primary-fixed"
                  : "bg-surface-container text-slate-500"
              }`}
            >
              3
            </div>
            <span
              className={`mt-2.5 text-xs sm:text-sm font-bold ${
                step === 3 ? "text-primary" : "text-slate-700"
              }`}
            >
              Upload Berkas
            </span>
            <span className="hidden sm:inline text-[11px] font-medium text-slate-400 uppercase mt-0.5">
              KK, Akta &amp; Foto
            </span>
          </button>
        </div>
      </div>

      {/* Form Content Steps */}
      <form
        onSubmit={handleSubmit}
        onKeyDown={(e) => {
          // Cegah Enter submit form sebelum berada di step 3
          if (e.key === "Enter" && (e.target as HTMLElement).tagName !== "TEXTAREA") {
            if (step < 3) {
              e.preventDefault();
              handleNext();
            }
          }
        }}
        className="flex flex-col gap-6"
      >
        {/* STEP 1: DATA SANTRI */}
        {step === 1 && (
          <div className="flex flex-col gap-6 animate-in fade-in duration-300">
            <div className="bg-surface-container-low p-4 sm:p-5 rounded-2xl border border-surface-container flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faUser} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Langkah 1: Identitas Calon Santri
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Pastikan data diri diisi sesuai dengan Kartu Keluarga (KK) atau Akta Kelahiran resmi.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-800">
                  Nama Lengkap Santri <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nama_lengkap"
                  value={formData.nama_lengkap}
                  onChange={handleChange}
                  placeholder="Contoh: Muhammad Faiz Al-Farisi"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.nama_lengkap ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.nama_lengkap && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.nama_lengkap}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  NIK (Nomor Induk Kependudukan) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  maxLength={16}
                  name="nik"
                  value={formData.nik}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    setFormData((prev) => ({ ...prev, nik: val }));
                    if (errors.nik) setErrors((prev) => ({ ...prev, nik: "" }));
                  }}
                  placeholder="16 digit sesuai KK"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.nik ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.nik && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.nik}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Jenis Kelamin <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3 h-[46px]">
                  <label
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl border cursor-pointer text-xs sm:text-sm font-semibold transition-all ${
                      formData.jenis_kelamin === "L"
                        ? "bg-primary-fixed border-primary text-primary"
                        : "bg-surface border-outline-variant/40 text-slate-600 hover:bg-surface-container"
                    }`}
                  >
                    <input
                      type="radio"
                      name="jenis_kelamin"
                      value="L"
                      checked={formData.jenis_kelamin === "L"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span>Laki-laki (Putra)</span>
                  </label>
                  <label
                    className={`flex items-center justify-center gap-2 px-3 py-2 rounded-xl border cursor-pointer text-xs sm:text-sm font-semibold transition-all ${
                      formData.jenis_kelamin === "P"
                        ? "bg-primary-fixed border-primary text-primary"
                        : "bg-surface border-outline-variant/40 text-slate-600 hover:bg-surface-container"
                    }`}
                  >
                    <input
                      type="radio"
                      name="jenis_kelamin"
                      value="P"
                      checked={formData.jenis_kelamin === "P"}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <span>Perempuan (Putri)</span>
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Tempat Lahir <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="tempat_lahir"
                  value={formData.tempat_lahir}
                  onChange={handleChange}
                  placeholder="Kota / Kabupaten lahir"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.tempat_lahir ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.tempat_lahir && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.tempat_lahir}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Tanggal Lahir <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="tanggal_lahir"
                  value={formData.tanggal_lahir}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.tanggal_lahir ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.tanggal_lahir && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.tanggal_lahir}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-800">
                  Pilihan Unit &amp; Jenjang Pendidikan <span className="text-red-500">*</span>
                </label>
                <select
                  name="jenjang"
                  value={formData.jenjang}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer font-medium"
                >
                  <option value="pondok">
                    Pondok Pesantren (Santri Mukim &amp; Asrama Salafiyah)
                  </option>
                  <option value="mts">
                    Madrasah Diniyah Salafiyah (Pengajian Kitab Kuning)
                  </option>
                  <option value="tahfidz">
                    Tahfidzul Qur&apos;an Intensif 30 Juz Bersanad
                  </option>
                  <option value="madin">
                    Madin &amp; TPQ (Madrasah Diniyah Sore / Non-Asrama)
                  </option>
                  <option value="ma">
                    Madrasah Aliyah (MA) Plus Keterampilan &amp; Sains
                  </option>
                  <option value="ra">
                    RA Plus Miftahul Huda (Pendidikan Anak Usia Dini / TK Islam)
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Asal Sekolah Sebelumnya <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="asal_sekolah"
                  value={formData.asal_sekolah}
                  onChange={handleChange}
                  placeholder="Contoh: SD Negeri 1 Pace, MI, dsb"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.asal_sekolah ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.asal_sekolah && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.asal_sekolah}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800 flex justify-between">
                  <span>Nomor WhatsApp Santri</span>
                  <span className="text-[10px] text-slate-400 uppercase">Opsional</span>
                </label>
                <input
                  type="tel"
                  name="wa_santri"
                  value={formData.wa_santri}
                  onChange={handleChange}
                  placeholder="08123456789 (bila santri memiliki HP)"
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: DATA WALI */}
        {step === 2 && (
          <div className="flex flex-col gap-6 animate-in fade-in duration-300">
            <div className="bg-surface-container-low p-4 sm:p-5 rounded-2xl border border-surface-container flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Langkah 2: Data Orang Tua / Wali
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Informasi wali akan digunakan panitia untuk konfirmasi berkas dan pelaporan hasil seleksi.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-800">
                  Nama Lengkap Orang Tua / Wali <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nama_wali"
                  value={formData.nama_wali}
                  onChange={handleChange}
                  placeholder="Nama ayah, ibu, atau wali yang bertanggung jawab"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.nama_wali ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.nama_wali && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.nama_wali}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Hubungan dengan Santri <span className="text-red-500">*</span>
                </label>
                <select
                  name="hubungan_wali"
                  value={formData.hubungan_wali}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-outline-variant/40 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
                >
                  <option value="Ayah Kandung">Ayah Kandung</option>
                  <option value="Ibu Kandung">Ibu Kandung</option>
                  <option value="Kakek / Nenek">Kakek / Nenek</option>
                  <option value="Paman / Bibi">Paman / Bibi</option>
                  <option value="Wali Lainnya">Wali Lainnya</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-800">
                  Pekerjaan Orang Tua / Wali <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="pekerjaan_wali"
                  value={formData.pekerjaan_wali}
                  onChange={handleChange}
                  placeholder="Contoh: Wiraswasta, Guru, Petani, PNS"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.pekerjaan_wali ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.pekerjaan_wali && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.pekerjaan_wali}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-800">
                  Nomor WhatsApp Aktif Wali <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="wa_wali"
                  value={formData.wa_wali}
                  onChange={handleChange}
                  placeholder="081331015036 (nomor yang bisa dihubungi panitia)"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary ${
                    errors.wa_wali ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.wa_wali && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.wa_wali}
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-bold text-slate-800">
                  Alamat Lengkap Domisili Sesuai KK <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={3}
                  name="alamat_lengkap"
                  value={formData.alamat_lengkap}
                  onChange={handleChange}
                  placeholder="Contoh: Dsn. Ngaglik, RT 003 / RW 005, Ds. Cerme, Kec. Pace, Kab. Nganjuk"
                  className={`w-full px-4 py-3 rounded-xl bg-surface border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary resize-none ${
                    errors.alamat_lengkap ? "border-red-500" : "border-outline-variant/40"
                  }`}
                />
                {errors.alamat_lengkap && (
                  <span className="text-[11px] text-red-500 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCircleExclamation} className="w-3 h-3 shrink-0" />
                    {errors.alamat_lengkap}
                  </span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: UPLOAD BERKAS */}
        {step === 3 && (
          <div className="flex flex-col gap-6 animate-in fade-in duration-300">
            <div className="bg-surface-container-low p-4 sm:p-5 rounded-2xl border border-surface-container flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faUpload} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Langkah 3: Upload Berkas Dokumen Santri
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Unggah berkas pendaftaran (format PDF, JPG, atau PNG maksimal 5MB). Berkas akan langsung tersimpan ke sistem database panitia.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Berkas KK */}
              <div className="flex flex-col gap-2 p-5 rounded-2xl bg-surface-container-low/60 border border-surface-container">
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
                  <span>Kartu Keluarga (KK)</span>
                </div>
                <p className="text-xs text-slate-500">
                  Foto jelas atau scan PDF Kartu Keluarga resmi.
                </p>
                <label className="mt-3 flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/50 rounded-xl p-4 cursor-pointer hover:bg-surface-container transition-colors text-center">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, "kk")}
                    className="sr-only"
                  />
                  {kkDataUrl ? (
                    <div className="flex flex-col items-center gap-1">
                      <FontAwesomeIcon icon={faCheckCircle} className="w-6 h-6 text-emerald-600" />
                      <span className="text-xs font-bold text-emerald-700">Berkas Terlampir</span>
                    </div>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faUpload} className="w-5 h-5 text-slate-400 mb-1" />
                      <span className="text-xs font-semibold text-primary">
                        Pilih File KK
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5">PDF/JPG max 5MB</span>
                    </>
                  )}
                </label>
                {formData.kkFileName && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold mt-1">
                    <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{formData.kkFileName}</span>
                  </div>
                )}
              </div>

              {/* Berkas Akta */}
              <div className="flex flex-col gap-2 p-5 rounded-2xl bg-surface-container-low/60 border border-surface-container">
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <FontAwesomeIcon icon={faFileLines} className="w-3.5 h-3.5" />
                  <span>Akta Kelahiran</span>
                </div>
                <p className="text-xs text-slate-500">
                  Foto atau scan Akta Kelahiran resmi santri.
                </p>
                <label className="mt-3 flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/50 rounded-xl p-4 cursor-pointer hover:bg-surface-container transition-colors text-center">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, "akta")}
                    className="sr-only"
                  />
                  {aktaDataUrl ? (
                    <div className="flex flex-col items-center gap-1">
                      <FontAwesomeIcon icon={faCheckCircle} className="w-6 h-6 text-emerald-600" />
                      <span className="text-xs font-bold text-emerald-700">Berkas Terlampir</span>
                    </div>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faUpload} className="w-5 h-5 text-slate-400 mb-1" />
                      <span className="text-xs font-semibold text-primary">
                        Pilih File Akta
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5">PDF/JPG max 5MB</span>
                    </>
                  )}
                </label>
                {formData.aktaFileName && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold mt-1">
                    <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{formData.aktaFileName}</span>
                  </div>
                )}
              </div>

              {/* Pas Foto Santri */}
              <div className="flex flex-col gap-2 p-5 rounded-2xl bg-surface-container-low/60 border border-surface-container">
                <div className="flex items-center gap-2 text-primary font-bold text-sm">
                  <FontAwesomeIcon icon={faCamera} className="w-3.5 h-3.5" />
                  <span>Pas Foto Santri (3x4)</span>
                </div>
                <p className="text-xs text-slate-500">
                  Foto berseragam rapi / berbusana muslim.
                </p>
                <label className="mt-3 flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/50 rounded-xl p-4 cursor-pointer hover:bg-surface-container transition-colors text-center">
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png"
                    onChange={(e) => handleFileChange(e, "foto")}
                    className="sr-only"
                  />
                  {fotoPreview ? (
                    <div className="w-16 h-20 relative rounded-lg overflow-hidden border border-slate-200 shadow-2xs">
                      <Image
                        src={fotoPreview}
                        alt="Preview Foto"
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faCamera} className="w-5 h-5 text-slate-400 mb-1" />
                      <span className="text-xs font-semibold text-primary">
                        Pilih Pas Foto
                      </span>
                      <span className="text-[10px] text-slate-400 mt-0.5">JPG/PNG max 3MB</span>
                    </>
                  )}
                </label>
                {formData.fotoFileName && (
                  <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold mt-1">
                    <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{formData.fotoFileName}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Summary Box */}
            <div className="p-4 bg-primary-fixed/30 rounded-2xl border border-primary/20 flex items-start gap-3">
              <FontAwesomeIcon icon={faCircleInfo} className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div className="text-xs text-slate-700 leading-relaxed">
                <strong>Catatan Berkas:</strong> Berkas fisik asli (KK, Akta, Ijazah/Surat Keterangan Lulus) harap dibawa saat tes baca Al-Qur&apos;an dan seleksi tatap muka di pesantren.
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons Bar */}
        <div className="pt-6 mt-4 border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-outline-variant/40 text-slate-700 text-sm font-semibold hover:bg-surface-container transition-all cursor-pointer"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
                <span>Langkah Sebelumnya</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <FontAwesomeIcon icon={faLock} className="w-3.5 h-3.5 text-primary" />
                <span>Data tersimpan aman &amp; terlindungi</span>
              </div>
            )}
          </div>

          <div>
            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary text-white text-sm font-semibold shadow-md hover:bg-primary-container transition-all cursor-pointer"
              >
                <span>Lanjut ke Langkah {step + 1}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting || !canSubmit}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-9 py-3.5 rounded-xl bg-secondary text-white text-sm font-bold shadow-md hover:bg-secondary/90 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Menyimpan ke Database...</span>
                ) : (
                  <>
                    <span>Kirim Pendaftaran Santri Baru</span>
                    <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
