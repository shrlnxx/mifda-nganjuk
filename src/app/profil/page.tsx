import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronRight,
  faShieldHalved,
  faBookOpen,
  faClockRotateLeft,
  faBullseye,
  faStar,
  faGraduationCap,
  faCircleCheck,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profil & Sejarah 1858 | Pondok Pesantren Miftahul Huda Nganjuk",
  description:
    "Mengenal sejarah berdirinya Pondok Pesantren Miftahul Huda sejak 1858 oleh KH. Syaribun, visi misi, silsilah kepemimpinan, dan dewan pengasuh di Nganjuk Jawa Timur.",
};

const DAFTAR_KITAB = [
  { nama: "Fathul Qarib", bidang: "Fiqih Madzhab Syafi'i", tingkat: "Wustho" },
  { nama: "Bulughul Maram", bidang: "Hadits Hukum", tingkat: "Ulya" },
  { nama: "Matan Al-Jurumiyah", bidang: "Gramatika Nahwu Dasar", tingkat: "Ula" },
  { nama: "Nadhom Imrithy", bidang: "Kaidah Nahwu Lanjutan", tingkat: "Wustho" },
  { nama: "Alfiyah Ibnu Malik", bidang: "Sastra & Nahwu 1000 Bait", tingkat: "Ulya" },
  { nama: "Qawaidul I'lal", bidang: "Kaidah Shorof & Perubahan Kata", tingkat: "Wustho" },
  { nama: "Al-Amtsilah At-Tashrifiyah", bidang: "Tashrif Shorof Dasar", tingkat: "Ula" },
  { nama: "Ta'limul Muta'allim", bidang: "Adab & Etika Menuntut Ilmu", tingkat: "Dasar" },
  { nama: "Adabul 'Alim wal Muta'allim", bidang: "Adab Santri Karya KH. Hasyim Asy'ari", tingkat: "Menengah" },
  { nama: "Bidayatul Hidayah", bidang: "Tasawuf Amali & Ibadah", tingkat: "Wustho" },
  { nama: "Nashoihul 'Ibad", bidang: "Nasihat & Kebajikan Syekh Nawawi", tingkat: "Wustho" },
  { nama: "Al-Hikam Al-'Athoiyyah", bidang: "Tasawuf Hakikat & Ma'rifat", tingkat: "Ulya" },
  { nama: "Tafsir Jalalain", bidang: "Tafsir Al-Qur'an Klasik", tingkat: "Ulya" },
];

const EKSTRAKURIKULER = [
  { nama: "Pembacaan Maulid Ad-Diba'i", desc: "Shalawat dan puji-pujian nabi setiap malam Jumat." },
  { nama: "Kajian Maulid Burdah", desc: "Syair sastra mahabbah Rasulullah SAW karya Imam Al-Bushiri." },
  { nama: "Manaqib Syaikh Abdul Qadir Al-Jailani", desc: "Riyadhah doa dan meneladani ketakwaan kekasih Allah." },
  { nama: "Seni Hadrah (Rebana)", desc: "Keterampilan seni musik Islami dan festival banjari." },
  { nama: "Khitobah & Muhadharah", desc: "Latihan pidato tiga bahasa (Indonesia, Arab, Inggris)." },
  { nama: "Qira'at & Khotmil Qur'an", desc: "Seni membaca ayat suci Al-Qur'an dengan lagu dan tajwid." },
  { nama: "Olahraga & Futsal", desc: "Menjaga kebugaran jasmani dan sportivitas santri." },
];

export default function ProfilPage() {
  return (
    <div className="w-full flex flex-col bg-surface">
      {/* 1. Header & Institutional Breadcrumb */}
      <section className="w-full bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface py-14 sm:py-16 border-b border-surface-container">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">
              Beranda
            </Link>
            <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5 text-slate-400" />
            <span className="text-primary">Profil & Sejarah</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs uppercase tracking-wider self-start ring-1 ring-primary/20">
                <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5" />
                <span>NSP: 510335180029 • Yayasan Miftahul Huda Cerme</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0f172a] tracking-tight leading-tight">
                Profil & Sejarah Pondok Pesantren
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Membina generasi santri berakhlakul karimah dan berwawasan global di lereng Gunung Wilis, Cerme, Pace, Nganjuk sejak tahun 1858.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
              <div className="flex items-center gap-3 px-4 py-3 bg-surface-container-lowest border border-surface-container rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-primary-fixed flex items-center justify-center text-primary">
                  <FontAwesomeIcon icon={faClockRotateLeft} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Berdiri</p>
                  <p className="text-lg font-bold text-primary leading-tight">Th. 1858</p>
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 bg-surface-container-lowest border border-surface-container rounded-2xl shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary">
                  <FontAwesomeIcon icon={faGraduationCap} className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Sanad</p>
                  <p className="text-lg font-bold text-secondary leading-tight">Aswaja NU</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sejarah Bersejarah 1858 */}
      <section className="w-full py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-widest block">
                Akar Sejarah Pesantren
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] tracking-tight mt-1">
                Kilas Balik Perjuangan KH. Syaribun (1858)
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              <p>
                Pondok Pesantren Miftahul Huda merupakan tempat menimba ilmu keagamaan Islam yang berdiri sekitar tahun <strong className="text-slate-900 font-bold">1858</strong>, didirikan oleh salah seorang eks-pasukan Pangeran Diponegoro bernama <strong className="text-slate-900 font-bold">KH. Syaribun (Haji Khosois)</strong> di Desa Cerme, Kecamatan Pace, Kabupaten Nganjuk, Jawa Timur.
              </p>
              <p>
                Pesantren ini teguh bermuara pada paham <strong className="text-slate-900 font-bold">Ahlussunnah wal Jama’ah An-Nahdliyah</strong>. Dalam kesehariannya, para santri diajarkan Al-Qur’an serta kajian berbagai kutubut turats (kitab kuning) baik dari disiplin fikih, akidah, tarikh, nahwu, sharaf, hingga tasawuf dengan menggunakan metode khas <em className="italic font-medium text-slate-800">makna gandul</em> Pegon.
              </p>
              <p>
                Dalam perjalanannya melintasi zaman, Pondok Pesantren Miftahul Huda telah melewati kepemimpinan 4 generasi masyayikh:
              </p>
            </div>

            {/* Silsilah Kepemimpinan 4 Generasi */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary text-white font-bold text-xs flex items-center justify-center shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">KH. Syaribun (Haji Khosois)</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Pendiri Awal • Eks-Laskar Diponegoro</p>
                </div>
              </div>

              <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary text-white font-bold text-xs flex items-center justify-center shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">Kyai Bakri Ronggo</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Generasi Kedua • Penguat Tradisi Salaf</p>
                </div>
              </div>

              <div className="p-4 bg-surface-container-low rounded-xl border border-surface-container flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary text-white font-bold text-xs flex items-center justify-center shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">KH. Hidayatullah & Kyai Syaikuddin</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Generasi Ketiga • Perluasan Madrasah</p>
                </div>
              </div>

              <div className="p-4 bg-primary-fixed/40 rounded-xl border border-primary/20 flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary text-white font-bold text-xs flex items-center justify-center shrink-0">
                  4
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">Abah Kyai Maftuh Hidayatullah</h4>
                  <p className="text-xs text-slate-600 mt-0.5">Pengasuh Saat Ini • Progresivitas & Modernisasi</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Visi & Misi Card (5 cols) */}
          <div className="lg:col-span-5 bg-surface-container-lowest border border-surface-container rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
                <FontAwesomeIcon icon={faBullseye} className="w-3.5 h-3.5" />
                <span>Visi Resmi Institusi</span>
              </div>
              <div className="bg-surface-container-low border-l-4 border-primary p-4 rounded-r-xl">
                <p className="text-slate-900 font-semibold italic text-sm sm:text-base leading-snug">
                  “Terwujudnya Generasi Islam Yang Terampil Qiro’ah, Tekun Beribadah, Berakhlak Karimah Dan Unggul Dalam Menghadapi Perubahan Zaman.”
                </p>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-wider mb-3">
                <FontAwesomeIcon icon={faStar} className="w-3.5 h-3.5" />
                <span>Misi Strategis Pesantren</span>
              </div>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                    Menyelenggarakan pendidikan yang berkualitas dalam pencapaian prestasi akademik dan non akademik.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                    Mewujudkan pembelajaran dan pembiasaan dalam mempelajari Al-Qur’an serta menjalankan ajaran agama Islam melalui kutubut turats.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                    Mewujudkan pembentukan karakter Islami yang mampu mengaktualisasikan diri dalam masyarakat.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-secondary-fixed text-secondary flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 leading-snug">
                    Menyelenggarakan tata kelola yang efektif, efisien, transparan, dan akuntabel.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Pengasuh & Pimpinan Pesantren */}
      <section className="w-full bg-surface-container-low py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-y border-surface-container">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2.5">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              Khadimul Ma&apos;had
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] tracking-tight">
              Pimpinan & Pengasuh Pesantren
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Masyayikh teladan yang mengasuh ruhani santri, membimbing kajian kitab kuning, dan mengawal nilai-nilai keluhuran kepesantrenan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto w-full">
            {/* Card Abah Kyai */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-container shadow-sm hover:shadow-lg transition-all flex flex-col">
              <div className="h-72 relative bg-surface-container flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/pengasuh-abah.png"
                  alt="Abah Kyai Maftuh Hidayatullah Pengasuh Pondok Pesantren Miftahul Huda Nganjuk"
                  fill
                  className="object-contain p-4 hover:scale-105 transition-transform"
                />
                <span className="absolute top-3 right-3 bg-primary text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  Pengasuh Utama
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1 gap-3">
                <div>
                  <h3 className="font-extrabold text-xl text-slate-900">
                    Abah KH. Maftuh Hidayatullah
                  </h3>
                  <p className="text-xs font-semibold text-primary uppercase tracking-wider mt-0.5">
                    Maftuhu Fadli Dziljud, S.Pd.I
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pengasuh Pondok Pesantren Miftahul Huda Nganjuk. Beliau memimpin progresivitas pesantren dengan membuka unit madrasah diniyah, TPQ, dan pendidikan anak usia dini tanpa melepaskan kesalafan turats leluhur.
                </p>
              </div>
            </div>

            {/* Card Ibu Nyai */}
            <div className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-surface-container shadow-sm hover:shadow-lg transition-all flex flex-col">
              <div className="h-72 relative bg-surface-container flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/pengasuh-nyai.png"
                  alt="Ibu Nyai Irkamah Pengasuh Pondok Pesantren Miftahul Huda Nganjuk"
                  fill
                  className="object-contain p-4 hover:scale-105 transition-transform"
                />
                <span className="absolute top-3 right-3 bg-secondary text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs">
                  Pengasuh Santri Putri
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1 gap-3">
                <div>
                  <h3 className="font-extrabold text-xl text-slate-900">
                    Ibu Nyai Irkamah
                  </h3>
                  <p className="text-xs font-semibold text-secondary uppercase tracking-wider mt-0.5">
                    Ibu Pengasuh & Pembina Santriwati
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Mendampingi kepengasuhan santri putri, pembinaan pengajian kitab dan tartil Al-Qur&apos;an santriwati, serta bimbingan akhlakul karimah keputrian di lingkungan ma&apos;had.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Kurikulum Kutubut Turats */}
      <section className="w-full py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-widest">
                Kajian Kitab Kuning
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] mt-1">
                Kutubut Turats yang Diajarkan
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Metode Makna Gandul & Bandongan/Sorogan
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DAFTAR_KITAB.map((kitab) => (
              <div
                key={kitab.nama}
                className="bg-surface-container-lowest p-4 rounded-xl border border-surface-container shadow-xs hover:border-primary/40 transition-colors flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0">
                  <FontAwesomeIcon icon={faBookOpen} className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-sm text-slate-900 truncate">{kitab.nama}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-surface-container text-primary shrink-0">
                      {kitab.tingkat}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{kitab.bidang}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ekstrakurikuler & Pembinaan Santri */}
      <section className="w-full bg-surface-container-low py-16 lg:py-20 px-4 sm:px-6 lg:px-8 border-t border-surface-container">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <span className="text-xs font-bold text-primary uppercase tracking-widest">
              Keterampilan & Riyadhah
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
              Kegiatan Ekstrakurikuler
            </h2>
            <p className="text-sm text-slate-600">
              Pengembangan bakat seni hadrah, khitobah dakwah, dan pembiasaan amaliyah nahdliyah santri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {EKSTRAKURIKULER.map((ekskul) => (
              <div
                key={ekskul.nama}
                className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container shadow-xs flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-bold text-base text-slate-900">{ekskul.nama}</h4>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{ekskul.desc}</p>
                </div>
                <div className="pt-4 mt-3 border-t border-surface-container flex items-center gap-2 text-xs font-semibold text-secondary">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3" />
                  <span>Rutin Tiap Pekan</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Footer CTA Profil */}
      <section className="w-full py-14 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-4xl mx-auto bg-primary-fixed/40 border border-primary/20 rounded-3xl p-8 sm:p-10 text-center flex flex-col items-center gap-4">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a]">
            Ingin Mengetahui Lebih Dekat Pondok Kami?
          </h3>
          <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
            Anda dapat melihat dokumentasi sarana prasarana pesantren melalui halaman galeri atau langsung mendaftar santri baru secara daring.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/galeri"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface-container-lowest text-primary font-bold text-sm shadow-xs hover:bg-surface-container transition-all"
            >
              <span>Jelajahi Galeri Pesantren</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/pendaftaran"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold text-sm shadow-md hover:bg-primary-container transition-all"
            >
              <span>Pendaftaran Santri Baru</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

