export type JenjangPendidikan = "pondok" | "mts" | "madin" | "ma" | "ra";

export type StatusPendaftar =
  | "pending"
  | "menunggu_pembayaran"
  | "diterima"
  | "ditolak";

export interface Pendaftar {
  id?: string;
  nomor_resi: string;
  nama_lengkap: string;
  nik: string;
  jenis_kelamin: "L" | "P";
  tempat_lahir: string;
  tanggal_lahir: string;
  jenjang: JenjangPendidikan;
  asal_sekolah: string;
  wa_santri?: string;

  // Data Wali
  nama_wali: string;
  hubungan_wali: string;
  pekerjaan_wali: string;
  wa_wali: string;
  alamat_lengkap: string;

  // Berkas URLs
  berkas_kk_url?: string;
  berkas_akta_url?: string;
  berkas_foto_url?: string;

  status: StatusPendaftar;
  created_at?: string;
  updated_at?: string;
}

export interface Artikel {
  id: string;
  judul: string;
  slug: string;
  ringkasan: string;
  konten: string;
  thumbnail_url: string;
  kategori: string;
  penulis: string;
  is_published: boolean;
  published_at: string;
  created_at: string;
}

export interface BannerPengumuman {
  id?: string;
  teks: string;
  link_url?: string;
  link_label?: string;
  is_active: boolean;
  updated_at?: string;
}

export type GaleriKategori =
  | "fasilitas"
  | "kbm"
  | "haflah"
  | "kegiatan"
  | "pengasuh";

export interface GaleriFoto {
  id: string;
  title: string;
  category: GaleriKategori;
  categoryLabel: string;
  imageSrc: string;
  caption: string;
  created_at?: string;
}

export interface PsbSyarat {
  id: string;
  judul: string;
  deskripsi: string;
  kategori: "berkas" | "kriteria" | "tahapan";
  wajib: boolean;
}

export interface PsbBiayaJenjang {
  id: string;
  jenjang: string;
  jenjangLabel: string;
  pendaftaran: number;
  infaqGedung: number;
  seragam: number;
  kitab: number;
  sppBulanPertama: number;
  keterangan: string;
}

export interface PsbSettings {
  tahunAjaran: string;
  gelombangAktif: string;
  statusPsb: "buka" | "tutup" | "segera";
  tanggalBuka: string;
  tanggalTutup: string;
  kuotaTotal: number;
  kuotaTerisi: number;
  catatanGelombang: string;
  hotlineWa: string;
  hotlineNama: string;
  bankNama: string;
  bankRekening: string;
  bankAtasNama: string;
  alamatSekretariat: string;
  jamPelayanan: string;
  syaratList: PsbSyarat[];
  biayaList: PsbBiayaJenjang[];
}

