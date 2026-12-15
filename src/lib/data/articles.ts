export interface ArticleData {
  id: string;
  judul: string;
  slug: string;
  ringkasan: string;
  konten: string;
  thumbnail_url: string;
  kategori: string;
  penulis: string;
  published_at: string;
  read_time: string;
}

export interface AgendaData {
  id: string;
  bulan: string;
  tanggal: string;
  judul: string;
  kategori: string;
  waktu: string;
  lokasi: string;
}

export const AGENDAS: AgendaData[] = [
  {
    id: "1",
    bulan: "NOV",
    tanggal: "02",
    judul: "Kajian Ahad Pagi: Tafsir Jalalain Surat Al-Kahfi",
    kategori: "Kajian Rutin",
    waktu: "06.00 WIB - Selesai",
    lokasi: "Masjid Jami' Pesantren Miftahul Huda",
  },
  {
    id: "2",
    bulan: "NOV",
    tanggal: "15",
    judul: "Ujian Seleksi & Tes Baca Kitab Santri Baru Gel. 1",
    kategori: "PSB 2025/2026",
    waktu: "08.00 - 15.00 WIB",
    lokasi: "Gedung Madrasah Diniyah Sabilil Muttaqin",
  },
  {
    id: "3",
    bulan: "OKT",
    tanggal: "22",
    judul: "Apel Akbar Hari Santri Nasional & Kirab Budaya",
    kategori: "Peringatan Nasional",
    waktu: "07.00 WIB",
    lokasi: "Halaman Utama Ma'had Cerme",
  },
];

export const ARTICLES: ArticleData[] = [
  {
    id: "1",
    judul: "Haflah Akhirus Sanah & Wisuda Santri Madin, TPQ, dan Khataman Kitab Angkatan Ke-18",
    slug: "haflah-akhirus-sanah-wisuda-santri-angkatan-18",
    ringkasan:
      "Sebanyak 64 santri putra dan putri menuntaskan ujian akhir madrasah diniyah serta prosesi khataman kitab kuning di hadapan Dewan Masyayikh Pondok Pesantren Miftahul Huda.",
    konten: `
Alhamdulillah, suasana haru dan khidmat menyelimuti Aula Utama Pondok Pesantren Miftahul Huda Cerme, Pace, Nganjuk dalam perhelatan akbar Haflah Akhirus Sanah dan Wisuda Santri Madin, TPQ, serta Khataman Kitab Kuning Angkatan Ke-18.

Sebanyak 64 santriwan dan santriwati dinyatakan lulus pengujian akhir kurikulum Madrasah Diniyah Sabilil Muttaqin, khatmil Qur'an bin nadzor, dan pembacaan kitab kuning di hadapan Dewan Masyayikh dan para asatidz.

Dalam tausiyahnya, Pengasuh Pondok Pesantren Miftahul Huda, Abah KH. Maftuh Hidayatullah menyampaikan pesan mendalam:
"Menuntut ilmu agama adalah gerbang awal untuk memelihara adab dan akhlak. Mahkota kemuliaan bagi para santri adalah ketika ilmu yang dipelajari tercermin dalam akhlakul karimah dan kemanfaatan di tengah-tengah masyarakat."

Acara ini dihadiri oleh jajaran Pengurus Cabang Nahdlatul Ulama (PCNU) Nganjuk, pejabat Kementerian Agama, para habaib, serta ribuan wali santri yang datang dari berbagai penjuru Jawa Timur dan luar pulau.
    `,
    thumbnail_url: "/images/haflah-ppmh.jpg",
    kategori: "Haflah & Wisuda",
    penulis: "Redaksi PPMH",
    published_at: "24 Oktober 2026",
    read_time: "4 Menit Baca",
  },
  {
    id: "2",
    judul: "Santri Miftahul Huda Raih Medali Emas Olimpiade Robotika Sains di Surabaya",
    slug: "santri-miftahul-huda-raih-emas-olimpiade-sains",
    ringkasan:
      "Inovasi irigasi sawah cerdas berbasis IoT karya santri Madrasah Aliyah sukses merebut medali emas tingkat regional dalam ajang sains terapan.",
    konten: `
Santri Madrasah Aliyah Plus Miftahul Huda kembali menorehkan prestasi gemilang di kancah sains modern regional Jawa Timur. Dalam ajang Kompetisi Robotika dan Sains Terapan yang diselenggarakan di Surabaya, tim riset santri berhasil menyabet Medali Emas.

Karya yang diusung adalah sistem automasi irigasi pertanian cerdas berbasis mikrokontroler Arduino dan sensor IoT untuk mendeteksi kelembaban tanah di kawasan persawahan lereng Gunung Wilis.

Keberhasilan ini membuktikan bahwa santri yang mendalami kitab kuning klasik seperti Alfiyah Ibnu Malik dan Fathul Qarib juga memiliki ketajaman nalar dalam menguasai teknologi dan pemrograman sains modern.
    `,
    thumbnail_url: "/images/santri-ngaji.png",
    kategori: "Prestasi Sains",
    penulis: "Klub Riset Ma'had",
    published_at: "18 Oktober 2026",
    read_time: "3 Menit Baca",
  },
  {
    id: "3",
    judul: "Kajian Akbar Bulanan & Bakti Sosial Santri Peduli Warga Desa Cerme",
    slug: "kajian-akbar-bakti-sosial-warga-cerme",
    ringkasan:
      "Penyaluran 500 paket sembako berkah serta pemeriksaan kesehatan gratis untuk masyarakat di lereng Gunung Wilis Nganjuk.",
    konten: `
Sebagai wujud amaliyah kepedulian sosial, Pondok Pesantren Miftahul Huda menyelenggarakan agenda rutin Kajian Akbar Bulanan yang dirangkai dengan aksi Bakti Sosial Peduli Masyarakat Dsn. Ngaglik dan sekitarnya.

Sebanyak 500 paket sembako hasil gotong royong santri dan alumni disalurkan kepada kaum dhuafa dan lansia. Selain itu, posko kesehatan gratis dibuka dengan melibatkan dokter dari Ikatan Alumni Kesehatan Miftahul Huda.

Kepala Desa Cerme menyampaikan apresiasi mendalam atas dedikasi pesantren yang senantiasa membawa kemanfaatan nyata dan keharmonisan bagi masyarakat sekitar sejak masa KH. Syaribun (1858).
    `,
    thumbnail_url: "/images/kbm-madin.jpg",
    kategori: "Bakti Sosial",
    penulis: "Lazis Ma'had",
    published_at: "12 Oktober 2026",
    read_time: "3 Menit Baca",
  },
  {
    id: "4",
    judul: "Pembukaan Daurah Ilmiah Kitab Shahih Bukhari Bersama Masyayikh",
    slug: "pembukaan-daurah-shahih-bukhari",
    ringkasan:
      "Majelis sima'i dan pengijazahan sanad hadits 40 hari penuh bersama ulama hadits terkemuka resmi dibuka untuk umum dan santri ulya.",
    konten: `
Pondok Pesantren Miftahul Huda resmi membuka Majelis Daurah Ilmiah pembacaan Kitab Al-Jami' Ash-Shahih karya Imam Al-Bukhari. Kegiatan ini berlangsung intensif selama 40 hari dengan sistem sima'i dan riwayah.

Pengajian diampu langsung oleh Dewan Masyayikh dan para alumni Timur Tengah, memberikan pendalaman makna harfiah, asbabul wurud hadits, serta kaidah istinbath hukum fiqih.

Daurah ini diikuti oleh ratusan santri tingkat Ulya, asatidz muda, serta peserta luar daerah yang bermukim sementara di ma'had.
    `,
    thumbnail_url: "/images/asatidz.jpg",
    kategori: "Kajian Turats",
    penulis: "Lembaga Bahtsul Masail",
    published_at: "05 Oktober 2026",
    read_time: "5 Menit Baca",
  },
  {
    id: "5",
    judul: "Penerimaan Santri Baru (PSB) Gelombang 1 Dibuka: Panduan & Jadwal",
    slug: "psb-gelombang-1-dibuka-panduan-jadwal",
    ringkasan:
      "Pendaftaran daring unit Pondok Pesantren Salafiyah, Madin & TPQ, serta RA Plus Miftahul Huda resmi dibuka beserta kemudahan fasilitas pendaftaran mandiri.",
    konten: `
Panitia Penerimaan Santri Baru (PSB) Pondok Pesantren Miftahul Huda Nganjuk resmi mengumumkan pembukaan pendaftaran Tahun Ajaran 2025/2026 Gelombang 1.

Pendaftaran dilakukan secara penuh melalui portal daring website resmi di tautan /pendaftaran. Calon santri mengisi identitas diri, data wali, serta mengunggah berkas scan KK dan Akta Kelahiran.

Gelombang 1 ini memprioritaskan penempatan asrama dan subsidi awal pendaftaran. Kuota dibatasi demi menjaga rasio ideal pembimbingan antara santri dan asatidz di kamar asrama.
    `,
    thumbnail_url: "/images/gedung-madin.jpg",
    kategori: "Pengumuman",
    penulis: "Panitia PSB",
    published_at: "01 Oktober 2026",
    read_time: "4 Menit Baca",
  },
  {
    id: "6",
    judul: "Ziarah Religi Auliya Walisongo & Napak Tilas Perjuangan Ulama Nusantara",
    slug: "ziarah-religi-auliya-walisongo",
    ringkasan:
      "Rihlah ilmiah santri tingkat akhir menyusuri jejak dakwah Walisongo di Jawa Timur dan Jawa Tengah untuk memperkokoh mahabbah dan ketawadhu'an.",
    konten: `
Kegiatan tahunan ziarah makam Auliya Walisongo dan masyayikh salaf kembali dilaksanakan oleh santri kelas akhir Pondok Pesantren Miftahul Huda.

Rombongan menziarahi makam Sunan Ampel Surabaya, Sunan Giri Gresik, Maulana Malik Ibrahim, Sunan Drajat Lamongan, Sunan Bonang Tuban, hingga makam para pendiri Nahdlatul Ulama di Jombang.

Kegiatan ini bertujuan menanamkan rasa syukur, adab tawassul, serta memahami sejarah perjuangan para wali dalam menyebarkan ajaran Islam yang damai dan berbudaya di tanah Nusantara.
    `,
    thumbnail_url: "/images/ziarah-santri.jpg",
    kategori: "Kegiatan Santri",
    penulis: "Sie Dakwah & Ziarah",
    published_at: "27 September 2026",
    read_time: "4 Menit Baca",
  },
];

const STORAGE_KEY = "mifda_blog_articles";

export function getStoredArticles(): ArticleData[] {
  if (typeof window === "undefined") {
    return ARTICLES;
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return ARTICLES;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (err) {
    console.error("Failed to parse blog articles from storage", err);
  }
  return ARTICLES;
}

export function saveStoredArticles(items: ArticleData[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event("mifda_articles_updated"));
  } catch (err) {
    console.error("Failed to save blog articles to storage", err);
  }
}

export function resetStoredArticles(): ArticleData[] {
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ARTICLES));
      window.dispatchEvent(new Event("mifda_articles_updated"));
    } catch (err) {
      console.error("Failed to reset blog articles in storage", err);
    }
  }
  return ARTICLES;
}

export function getArticleBySlug(slug: string): ArticleData | undefined {
  const all = getStoredArticles();
  return all.find((a) => a.slug === slug);
}


