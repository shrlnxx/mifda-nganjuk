export interface PendaftarItem {
  id: string;
  nomor_resi: string;
  nama_lengkap: string;
  nik: string;
  jenis_kelamin: "L" | "P";
  tempat_lahir?: string;
  tanggal_lahir?: string;
  jenjang: "mts" | "ma" | "tahfidz" | "ra" | "pondok" | "madin" | string;
  jenjangLabel: string;
  asal_sekolah: string;
  nama_wali: string;
  hubungan_wali?: string;
  pekerjaan_wali?: string;
  wa_wali: string;
  wa_santri?: string;
  alamat_lengkap: string;
  status: "pending" | "menunggu_pembayaran" | "diterima" | "ditolak";
  created_at: string;
  berkas_kk_url?: string;
  berkas_akta_url?: string;
  berkas_foto_url?: string;
  catatan?: string;
}

export const JENJANG_LABELS: Record<string, string> = {
  mts: "Madrasah Diniyah Salafiyah",
  tahfidz: "Tahfidzul Qur'an 30 Juz",
  ma: "Madrasah Aliyah Plus Sains",
  ra: "RA Plus Miftahul Huda",
  pondok: "Pondok Pesantren (Salafiyah)",
  madin: "Madrasah Diniyah (Madin) & TPQ",
};

export const INITIAL_PENDAFTAR_DATA: PendaftarItem[] = [
  {
    id: "1",
    nomor_resi: "MH-2026-0842",
    nama_lengkap: "Muhammad Faiz Al-Farisi",
    nik: "3518051203090001",
    jenis_kelamin: "L",
    jenjang: "mts",
    jenjangLabel: "Madrasah Diniyah Salafiyah",
    asal_sekolah: "SMPN 1 Pace",
    nama_wali: "H. Ahmad Fauzi (Ayah)",
    hubungan_wali: "Ayah Kandung",
    pekerjaan_wali: "Wiraswasta",
    wa_wali: "081331015036",
    alamat_lengkap: "Dsn. Cerme Timur, RT 02/RW 03, Pace, Nganjuk",
    status: "pending",
    created_at: "03 Nov 2026",
    berkas_kk_url: "/images/gedung-madin.jpg",
    berkas_akta_url: "/images/gedung-madin.jpg",
    berkas_foto_url: "/images/santri-ngaji.png",
  },
  {
    id: "2",
    nomor_resi: "MH-2026-0791",
    nama_lengkap: "Aisyah Nur Rahmah",
    nik: "3518055507100003",
    jenis_kelamin: "P",
    jenjang: "tahfidz",
    jenjangLabel: "Tahfidzul Qur'an 30 Juz",
    asal_sekolah: "MTs Negeri Nganjuk",
    nama_wali: "Hj. Siti Aminah (Ibu)",
    hubungan_wali: "Ibu Kandung",
    pekerjaan_wali: "Guru",
    wa_wali: "085755240349",
    alamat_lengkap: "Jl. Mastrip No. 12, Nganjuk",
    status: "menunggu_pembayaran",
    created_at: "02 Nov 2026",
    berkas_kk_url: "/images/gedung-madin.jpg",
    berkas_akta_url: "/images/gedung-madin.jpg",
    berkas_foto_url: "/images/santri-ngaji.png",
  },
  {
    id: "3",
    nomor_resi: "MH-2026-0750",
    nama_lengkap: "Ahmad Zaki Mubarak",
    nik: "3518051804080002",
    jenis_kelamin: "L",
    jenjang: "ma",
    jenjangLabel: "Madrasah Aliyah Plus Sains",
    asal_sekolah: "SMP Islam Cerme",
    nama_wali: "Bpk. Ridwan Hakim (Ayah)",
    hubungan_wali: "Ayah Kandung",
    pekerjaan_wali: "PNS",
    wa_wali: "087830070859",
    alamat_lengkap: "Dsn. Ngaglik, Ds. Cerme, Pace, Nganjuk",
    status: "diterima",
    created_at: "01 Nov 2026",
    berkas_kk_url: "/images/gedung-madin.jpg",
    berkas_akta_url: "/images/gedung-madin.jpg",
    berkas_foto_url: "/images/santri-ngaji.png",
  },
  {
    id: "4",
    nomor_resi: "MH-2026-0712",
    nama_lengkap: "Fathimah Az-Zahra",
    nik: "3518056209210004",
    jenis_kelamin: "P",
    jenjang: "ra",
    jenjangLabel: "RA Plus Miftahul Huda",
    asal_sekolah: "PAUD Melati Nganjuk",
    nama_wali: "Ibu Nurul Laili (Ibu)",
    hubungan_wali: "Ibu Kandung",
    pekerjaan_wali: "Ibu Rumah Tangga",
    wa_wali: "081234567890",
    alamat_lengkap: "Kecamatan Loceret, Kab. Nganjuk",
    status: "diterima",
    created_at: "31 Okt 2026",
    berkas_kk_url: "/images/gedung-madin.jpg",
    berkas_akta_url: "/images/gedung-madin.jpg",
    berkas_foto_url: "/images/santri-ngaji.png",
  },
  {
    id: "5",
    nomor_resi: "MH-2026-0688",
    nama_lengkap: "Bilal Habibi Ramadhan",
    nik: "3518052011090005",
    jenis_kelamin: "L",
    jenjang: "tahfidz",
    jenjangLabel: "Tahfidzul Qur'an 30 Juz",
    asal_sekolah: "SDN 2 Pace",
    nama_wali: "Bpk. Hasan Bisri (Ayah)",
    hubungan_wali: "Ayah Kandung",
    pekerjaan_wali: "Petani",
    wa_wali: "085608153357",
    alamat_lengkap: "Tanjunganom, Kab. Nganjuk",
    status: "pending",
    created_at: "30 Okt 2026",
    berkas_kk_url: "/images/gedung-madin.jpg",
    berkas_akta_url: "/images/gedung-madin.jpg",
    berkas_foto_url: "/images/santri-ngaji.png",
  },
];

const STORAGE_KEY = "mifda_pendaftar_list";

export function getStoredPendaftarList(): PendaftarItem[] {
  if (typeof window === "undefined") {
    return INITIAL_PENDAFTAR_DATA;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_PENDAFTAR_DATA));
      return INITIAL_PENDAFTAR_DATA;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error("Failed to parse pendaftar list from storage", err);
  }
  return INITIAL_PENDAFTAR_DATA;
}

export function saveStoredPendaftarList(items: PendaftarItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("mifda_pendaftar_updated"));
  } catch (err) {
    console.error("Failed to save pendaftar list to storage", err);
  }
}

export function addStoredPendaftar(item: PendaftarItem): void {
  const current = getStoredPendaftarList();
  // Taruh pendaftar baru di urutan paling atas
  const updated = [item, ...current];
  saveStoredPendaftarList(updated);
}

export function updateStoredPendaftarStatus(
  id: string,
  newStatus: PendaftarItem["status"]
): void {
  const current = getStoredPendaftarList();
  const updated = current.map((p) =>
    p.id === id ? { ...p, status: newStatus } : p
  );
  saveStoredPendaftarList(updated);
}

export function deleteStoredPendaftar(id: string): void {
  const current = getStoredPendaftarList();
  const updated = current.filter((p) => p.id !== id);
  saveStoredPendaftarList(updated);
}
