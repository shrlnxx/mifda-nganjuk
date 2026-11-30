import { GaleriFoto, GaleriKategori } from "@/types";

export const GALERI_CATEGORIES: { key: GaleriKategori; label: string }[] = [
  { key: "fasilitas", label: "Fasilitas & Gedung" },
  { key: "kbm", label: "KBM & Diniyah" },
  { key: "haflah", label: "Haflah & Wisuda" },
  { key: "kegiatan", label: "Kegiatan & Ziarah" },
  { key: "pengasuh", label: "Masyayikh & Pengasuh" },
];

export const INITIAL_GALLERY_ITEMS: GaleriFoto[] = [
  {
    id: "1",
    title: "Gedung Madrasah Diniyah Sabilil Muttaqin",
    category: "fasilitas",
    categoryLabel: "Fasilitas & Gedung",
    imageSrc: "/images/gedung-madin.jpg",
    caption:
      "Gedung madrasah yang representatif dan nyaman untuk pengajian santri di Cerme Barat, Pace, Nganjuk.",
    created_at: "01 Nov 2026",
  },
  {
    id: "2",
    title: "Haflah Akhirussanah & Wisuda Santri",
    category: "haflah",
    categoryLabel: "Haflah & Wisuda",
    imageSrc: "/images/haflah-ppmh.jpg",
    caption:
      "Momen khidmat prosesi wisuda santri TPQ, Madin, dan khatmil Qur'an Pondok Pesantren Miftahul Huda.",
    created_at: "02 Nov 2026",
  },
  {
    id: "3",
    title: "Kajian Kitab Kuning Bermakna Gandul",
    category: "kbm",
    categoryLabel: "KBM & Diniyah",
    imageSrc: "/images/santri-ngaji.png",
    caption:
      "Kang santri tekun mencatat maknani kitab turats klasik didampingi ustadz pengampu.",
    created_at: "02 Nov 2026",
  },
  {
    id: "4",
    title: "Dewan Asatidz & Tenaga Pendidik",
    category: "haflah",
    categoryLabel: "Haflah & Wisuda",
    imageSrc: "/images/asatidz.jpg",
    caption:
      "Jajaran asatidz berdedikasi tinggi mengawal keilmuan dan adab para santri sehari-hari.",
    created_at: "03 Nov 2026",
  },
  {
    id: "5",
    title: "Suasana Belajar Mengajar Madrasah",
    category: "kbm",
    categoryLabel: "KBM & Diniyah",
    imageSrc: "/images/kbm-madin.jpg",
    caption:
      "Interaksi edukatif aktif antara ustadz dan santri dalam memperdalam gramatika Arab dan syariat.",
    created_at: "03 Nov 2026",
  },
  {
    id: "6",
    title: "Peringatan Maulid Nabi Muhammad SAW",
    category: "kegiatan",
    categoryLabel: "Kegiatan & Ziarah",
    imageSrc: "/images/maulid-nabi.jpg",
    caption:
      "Lantunan shalawat Diba'i dan Burdah mempererat mahabbah kepada baginda Rasulullah SAW.",
    created_at: "04 Nov 2026",
  },
  {
    id: "7",
    title: "Ziarah Santri & Rihlah Ilmiah Nusantara",
    category: "kegiatan",
    categoryLabel: "Kegiatan & Ziarah",
    imageSrc: "/images/ziarah-santri.jpg",
    caption:
      "Ziarah makam Auliya dan masyayikh Nusantara untuk meneladani perjuangan dakwah para ulama.",
    created_at: "04 Nov 2026",
  },
  {
    id: "8",
    title: "Abah Kyai Maftuh Hidayatullah",
    category: "pengasuh",
    categoryLabel: "Masyayikh & Pengasuh",
    imageSrc: "/images/pengasuh-abah.png",
    caption:
      "Pengasuh Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk Jawa Timur.",
    created_at: "05 Nov 2026",
  },
  {
    id: "9",
    title: "Ibu Nyai Irkamah",
    category: "pengasuh",
    categoryLabel: "Masyayikh & Pengasuh",
    imageSrc: "/images/pengasuh-nyai.png",
    caption:
      "Ibu Pengasuh dan pembina santriwati Pondok Pesantren Miftahul Huda.",
    created_at: "05 Nov 2026",
  },
];

const STORAGE_KEY = "mifda_gallery_items";

export function getStoredGalleryItems(): GaleriFoto[] {
  if (typeof window === "undefined") {
    return INITIAL_GALLERY_ITEMS;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return INITIAL_GALLERY_ITEMS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error("Failed to parse gallery items from storage", err);
  }
  return INITIAL_GALLERY_ITEMS;
}

export function saveStoredGalleryItems(items: GaleriFoto[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("mifda_gallery_updated"));
  } catch (err) {
    console.error("Failed to save gallery items to storage", err);
  }
}

