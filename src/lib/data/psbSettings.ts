import { PsbSettings, PsbSyarat, PsbBiayaJenjang } from "@/types";

export const DEFAULT_PSB_SYARAT: PsbSyarat[] = [
  {
    id: "s1",
    judul: "Fotokopi Kartu Keluarga (KK)",
    deskripsi: "Pindaian atau fotokopi KK terbaru sebanyak 2 lembar yang masih berlaku.",
    kategori: "berkas",
    wajib: true,
  },
  {
    id: "s2",
    judul: "Fotokopi Akta Kelahiran Resmi",
    deskripsi: "Pindaian atau fotokopi Akta Kelahiran calon santri dari Disdukcapil.",
    kategori: "berkas",
    wajib: true,
  },
  {
    id: "s3",
    judul: "Pas Foto Berwarna Ukuran 3x4",
    deskripsi: "Pas foto santri berbusana muslim/muslimah rapi dengan latar belakang biru/merah (3 lembar).",
    kategori: "berkas",
    wajib: true,
  },
  {
    id: "s4",
    judul: "Fotokopi Ijazah / SKL Terakhir",
    deskripsi: "Ijazah atau Surat Keterangan Lulus dari jenjang pendidikan sebelumnya (SD/MI/SMP/MTs).",
    kategori: "berkas",
    wajib: false,
  },
  {
    id: "s5",
    judul: "Surat Keterangan Sehat",
    deskripsi: "Surat keterangan bebas penyakit menular dari dokter puskesmas / klinik resmi.",
    kategori: "berkas",
    wajib: false,
  },
  {
    id: "s6",
    judul: "Kemampuan Membaca Al-Qur'an Dasar",
    deskripsi: "Calon santri mampu membaca huruf hijaiyah dan Al-Qur'an (ada matrikulasi bagi pemula).",
    kategori: "kriteria",
    wajib: true,
  },
  {
    id: "s7",
    judul: "Siap Bermukim di Asrama Pondok",
    deskripsi: "Sanggup mentaati disiplin dan tata tertib asrama salafiyah Pondok Pesantren Miftahul Huda.",
    kategori: "kriteria",
    wajib: true,
  },
  {
    id: "s8",
    judul: "Tes Baca Al-Qur'an & Wawancara Komitmen",
    deskripsi: "Mengikuti tes makharijul huruf, tajwid, dan wawancara bersama orang tua/wali santri.",
    kategori: "tahapan",
    wajib: true,
  },
];

export const DEFAULT_PSB_BIAYA: PsbBiayaJenjang[] = [
  {
    id: "b1",
    jenjang: "pondok",
    jenjangLabel: "Pondok Pesantren (Santri Asrama)",
    pendaftaran: 50000,
    infaqGedung: 0,
    seragam: 210000,
    kitab: 70000,
    sppBulanPertama: 10000,
    keterangan: "Pendaftaran Rp. 50.000, Syahriah Rp. 10.000, T-shirt Rp. 90.000, 1 set kitab Rp. 70.000, Jasket Rp. 120.000. Total Rp 340.000. Belum termasuk iuran haflah Rp 50.000.",
  },
  {
    id: "b2",
    jenjang: "madin_tpq",
    jenjangLabel: "Madin & TPQ",
    pendaftaran: 20000,
    infaqGedung: 0,
    seragam: 0,
    kitab: 40000,
    sppBulanPertama: 10000,
    keterangan: "Pendaftaran Rp. 20.000 (termasuk syahriah bln pertama), Syahriah bulanan Rp. 10.000, 1 set kitab & jilid Rp. 40.000. Total Rp 70.000. Belum termasuk iuran haflah Rp 50.000.",
  },
  {
    id: "b3",
    jenjang: "ra",
    jenjangLabel: "RA Plus Miftahul Huda (TK A & B)",
    pendaftaran: 0,
    infaqGedung: 0,
    seragam: 260000,
    kitab: 259000,
    sppBulanPertama: 27000,
    keterangan: "Formulir & seragam olahraga GRATIS. Masuk awal mulai Rp 388k - Rp 569k. SPP + Majalah: Rp 27k/bln. Belum termasuk iuran haflah Rp 50.000.",
  },
];

export const DEFAULT_PSB_SETTINGS: PsbSettings = {
  tahunAjaran: "2025/2026",
  gelombangAktif: "Gelombang 1",
  statusPsb: "buka",
  tanggalBuka: "2025-11-01",
  tanggalTutup: "2026-06-30",
  kuotaTotal: 150,
  kuotaTerisi: 42,
  catatanGelombang:
    "Pendaftaran Gelombang 1 dibuka dengan prioritas penempatan kamar asrama santri dan beasiswa keringanan infak masuk bagi santri berprestasi.",
  hotlineWa: "081331015036",
  hotlineNama: "Ustadz H. Ahmad Ridwan (Ketua PSB)",
  bankNama: "Bank Syariah Indonesia (BSI)",
  bankRekening: "7123-4567-89",
  bankAtasNama: "Yayasan Pondok Pesantren Miftahul Huda Cerme",
  alamatSekretariat: "Kantor Pusat PSB, Jl. Pesantren No. 01, Cerme Barat, Pace, Nganjuk Jawa Timur 64472",
  jamPelayanan: "Senin - Ahad (Pukul 08.00 - 16.30 WIB)",
  syaratList: DEFAULT_PSB_SYARAT,
  biayaList: DEFAULT_PSB_BIAYA,
};

const STORAGE_KEY = "mifda_psb_settings";

export function getStoredPsbSettings(): PsbSettings {
  if (typeof window === "undefined") {
    return DEFAULT_PSB_SETTINGS;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PSB_SETTINGS;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return {
        ...DEFAULT_PSB_SETTINGS,
        ...parsed,
        syaratList: parsed.syaratList || DEFAULT_PSB_SYARAT,
        biayaList: parsed.biayaList || DEFAULT_PSB_BIAYA,
      };
    }
  } catch (err) {
    console.error("Failed to parse PSB settings from storage", err);
  }
  return DEFAULT_PSB_SETTINGS;
}

export function saveStoredPsbSettings(settings: PsbSettings): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event("mifda_psb_settings_updated"));
  } catch (err) {
    console.error("Failed to save PSB settings to storage", err);
  }
}

export function resetStoredPsbSettings(): PsbSettings {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PSB_SETTINGS));
      window.dispatchEvent(new Event("mifda_psb_settings_updated"));
    } catch (err) {
      console.error("Failed to reset PSB settings in storage", err);
    }
  }
  return DEFAULT_PSB_SETTINGS;
}

