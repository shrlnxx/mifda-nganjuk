"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faDownload,
  faPhone,
  faEye,
  faXmark,
  faCircleCheck,
  faFileExcel,
  faFilePdf,
  faPrint,
  faTrashCan,
} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import {
  PendaftarItem,
  getStoredPendaftarList,
  updateStoredPendaftarStatus,
  deleteStoredPendaftar,
} from "@/lib/data/pendaftar";

export default function PendaftarPage() {
  const [data, setData] = useState<PendaftarItem[]>([]);
  const [search, setSearch] = useState("");
  const [filterJenjang, setFilterJenjang] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [previewItem, setPreviewItem] = useState<PendaftarItem | null>(null);

  useEffect(() => {
    setData(getStoredPendaftarList());
    const handleUpdate = () => {
      setData(getStoredPendaftarList());
    };
    window.addEventListener("mifda_pendaftar_updated", handleUpdate);
    return () => {
      window.removeEventListener("mifda_pendaftar_updated", handleUpdate);
    };
  }, []);

  // Filtered List
  const filteredData = data.filter((item) => {
    const matchSearch =
      item.nama_lengkap.toLowerCase().includes(search.toLowerCase()) ||
      item.nomor_resi.toLowerCase().includes(search.toLowerCase()) ||
      item.nik.includes(search);
    const matchJenjang =
      filterJenjang === "all" ? true : item.jenjang === filterJenjang;
    const matchStatus =
      filterStatus === "all" ? true : item.status === filterStatus;
    return matchSearch && matchJenjang && matchStatus;
  });

  // Status Change Handler
  const handleStatusChange = (
    id: string,
    newStatus: "pending" | "menunggu_pembayaran" | "diterima" | "ditolak"
  ) => {
    updateStoredPendaftarStatus(id, newStatus);
    setData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const handleDelete = (id: string, nama: string) => {
    if (confirm(`Hapus data pendaftaran santri "${nama}" dari sistem?`)) {
      deleteStoredPendaftar(id);
      setData((prev) => prev.filter((item) => item.id !== id));
      if (previewItem?.id === id) setPreviewItem(null);
    }
  };

  // 1. Export Excel Spreadsheet (.csv dengan BOM UTF-8)
  const handleExportExcel = () => {
    const headers = [
      "No",
      "Nomor Resi",
      "Nama Lengkap Santri",
      "NIK",
      "Jenis Kelamin",
      "Jenjang Pilihan",
      "Asal Sekolah",
      "Nama Orang Tua / Wali",
      "Nomor WhatsApp Wali",
      "Alamat Lengkap",
      "Status Penerimaan",
      "Tanggal Pendaftaran",
    ];
    const rows = filteredData.map((item, idx) => [
      idx + 1,
      `"${item.nomor_resi}"`,
      `"${item.nama_lengkap.replace(/"/g, '""')}"`,
      `'${item.nik}`,
      `"${item.jenis_kelamin === "L" ? "Laki-laki" : "Perempuan"}"`,
      `"${item.jenjangLabel}"`,
      `"${item.asal_sekolah.replace(/"/g, '""')}"`,
      `"${item.nama_wali.replace(/"/g, '""')}"`,
      `'${item.wa_wali}`,
      `"${item.alamat_lengkap.replace(/"/g, '""')}"`,
      `"${
        item.status === "diterima"
          ? "Diterima"
          : item.status === "menunggu_pembayaran"
          ? "Menunggu Pembayaran"
          : item.status === "ditolak"
          ? "Ditolak"
          : "Menunggu Verifikasi"
      }"`,
      `"${item.created_at}"`,
    ]);

    // Prepend UTF-8 BOM (\uFEFF) agar Microsoft Excel membuka karakter & nomor NIK dengan benar
    const csvContent =
      "\uFEFF" +
      [headers.join(";"), ...rows.map((e) => e.join(";"))].join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Data_Santri_PSB_PPMH_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 2. Export & Cetak PDF Rekapitulasi Resmi
  const handleExportPDF = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Harap izinkan pop-up peramban untuk mencetak dokumen PDF.");
      return;
    }

    const tglCetak = new Date().toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const statusCounts = {
      total: filteredData.length,
      diterima: filteredData.filter((d) => d.status === "diterima").length,
      pending: filteredData.filter((d) => d.status === "pending").length,
      menunggu_pembayaran: filteredData.filter((d) => d.status === "menunggu_pembayaran").length,
      ditolak: filteredData.filter((d) => d.status === "ditolak").length,
    };

    const tableRowsHtml = filteredData
      .map(
        (item, index) => `
        <tr style="border-bottom: 1px solid #e2e8f0; font-size: 11px;">
          <td style="padding: 7px 5px; text-align: center;">${index + 1}</td>
          <td style="padding: 7px 5px; font-weight: bold; font-family: monospace;">${item.nomor_resi}</td>
          <td style="padding: 7px 5px;">
            <div style="font-weight: bold; color: #0f172a;">${item.nama_lengkap}</div>
            <div style="font-size: 9.5px; color: #64748b;">NIK: ${item.nik} (${item.jenis_kelamin === "L" ? "Laki-laki" : "Perempuan"})</div>
          </td>
          <td style="padding: 7px 5px;">${item.jenjangLabel}</td>
          <td style="padding: 7px 5px;">${item.asal_sekolah}</td>
          <td style="padding: 7px 5px;">
            <div>${item.nama_wali}</div>
            <div style="font-size: 9.5px; color: #0284c7; font-family: monospace;">WA: ${item.wa_wali}</div>
          </td>
          <td style="padding: 7px 5px; text-align: center;">
            <span style="
              display: inline-block;
              padding: 2.5px 7px;
              border-radius: 9999px;
              font-size: 9px;
              font-weight: bold;
              ${
                item.status === "diterima"
                  ? "background: #dcfce7; color: #15803d; border: 1px solid #86efac;"
                  : item.status === "menunggu_pembayaran"
                  ? "background: #e0f2fe; color: #0369a1; border: 1px solid #7dd3fc;"
                  : item.status === "ditolak"
                  ? "background: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5;"
                  : "background: #fef3c7; color: #b45309; border: 1px solid #fde68a;"
              }
            ">
              ${
                item.status === "diterima"
                  ? "DITERIMA"
                  : item.status === "menunggu_pembayaran"
                  ? "MENUNGGU BAYAR"
                  : item.status === "ditolak"
                  ? "DITOLAK"
                  : "MENUNGGU VERIF"
              }
            </span>
          </td>
          <td style="padding: 7px 5px; text-align: center; color: #64748b; font-size: 10px;">${item.created_at}</td>
        </tr>
      `
      )
      .join("");

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="id">
        <head>
          <meta charset="utf-8" />
          <title>Rekapitulasi Calon Santri Baru (PSB) - PPMH Nganjuk</title>
          <style>
            @page { size: A4 landscape; margin: 12mm 14mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #1e293b; margin: 0; padding: 0; }
            .kop { display: flex; align-items: center; justify-content: space-between; border-bottom: 3px double #0f172a; padding-bottom: 8px; margin-bottom: 12px; }
            .kop-text { text-align: center; flex: 1; }
            .kop-text h2 { margin: 0; font-size: 15px; font-weight: 800; letter-spacing: 0.5px; color: #0037b0; }
            .kop-text h1 { margin: 2px 0; font-size: 18px; font-weight: 900; letter-spacing: 1px; color: #0f172a; }
            .kop-text p { margin: 1px 0; font-size: 10px; color: #475569; }
            .doc-title { text-align: center; margin: 12px 0 10px 0; }
            .doc-title h3 { margin: 0; font-size: 14px; text-transform: uppercase; font-weight: 800; text-decoration: underline; }
            .doc-title p { margin: 3px 0 0 0; font-size: 10px; color: #64748b; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
            th { background: #f1f5f9; color: #334155; font-size: 10px; font-weight: 800; text-transform: uppercase; padding: 7px 5px; border-top: 1px solid #cbd5e1; border-bottom: 2px solid #94a3b8; }
            .summary-box { display: flex; gap: 10px; font-size: 10px; margin-bottom: 14px; }
            .summary-item { padding: 4px 10px; border-radius: 4px; border: 1px solid #e2e8f0; background: #f8fafc; }
            .ttd-container { display: flex; justify-content: space-between; margin-top: 20px; font-size: 11px; page-break-inside: avoid; }
            .ttd-box { width: 220px; text-align: center; }
            .ttd-space { height: 50px; }
            @media print {
              .no-print { display: none !important; }
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          <div class="no-print" style="background: #0037b0; color: white; padding: 10px 16px; text-align: center; font-size: 12px; font-weight: bold; margin-bottom: 16px; border-radius: 8px;">
            📄 Dokumen Rekapitulasi Siap Dicetak atau Disimpan sebagai PDF.
            <button onclick="window.print()" style="margin-left: 14px; padding: 5px 14px; font-weight: bold; background: white; color: #0037b0; border: none; border-radius: 6px; cursor: pointer;">Cetak / Simpan PDF Sekarang</button>
          </div>

          <div class="kop">
            <div style="width: 60px; text-align: center;">
              <img src="${window.location.origin}/images/logo.png" style="width: 52px; height: 52px; object-fit: contain;" alt="Logo PPMH" />
            </div>
            <div class="kop-text">
              <h2>YAYASAN PONDOK PESANTREN MIFTAHUL HUDA</h2>
              <h1>PANITIA PENERIMAAN SANTRI BARU (PSB)</h1>
              <p>NSP: 510335180029 • Akta Notaris No. 64/2015</p>
              <p>Jl. Pesantren No. 01, Cerme Barat, Kec. Pace, Kab. Nganjuk, Jawa Timur 64472 • Hotline WA: 0813-3101-5036</p>
            </div>
            <div style="width: 60px;"></div>
          </div>

          <div class="doc-title">
            <h3>REKAPITULASI DATA CALON SANTRI BARU TA 2025/2026</h3>
            <p>Dicetak: ${tglCetak} | Filter Program: ${filterJenjang === "all" ? "Semua Jenjang" : filterJenjang.toUpperCase()} | Status: ${filterStatus === "all" ? "Semua Status" : filterStatus.toUpperCase()}</p>
          </div>

          <div class="summary-box">
            <div class="summary-item"><strong>Total Data:</strong> ${statusCounts.total} Santri</div>
            <div class="summary-item" style="color: #15803d; border-color: #86efac; background: #f0fdf4;"><strong>Diterima:</strong> ${statusCounts.diterima}</div>
            <div class="summary-item" style="color: #b45309; border-color: #fde68a; background: #fffbeb;"><strong>Menunggu Verifikasi:</strong> ${statusCounts.pending}</div>
            <div class="summary-item" style="color: #0369a1; border-color: #7dd3fc; background: #f0f9ff;"><strong>Menunggu Pembayaran:</strong> ${statusCounts.menunggu_pembayaran}</div>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 25px;">No</th>
                <th style="width: 95px;">No. Resi</th>
                <th style="text-align: left;">Nama Santri & NIK</th>
                <th style="text-align: left;">Jenjang Pilihan</th>
                <th style="text-align: left;">Asal Sekolah</th>
                <th style="text-align: left;">Wali & Kontak</th>
                <th style="width: 100px;">Status</th>
                <th style="width: 80px;">Tgl Daftar</th>
              </tr>
            </thead>
            <tbody>
              ${tableRowsHtml}
            </tbody>
          </table>

          <div class="ttd-container">
            <div class="ttd-box">
              <p>Mengetahui,<br /><strong>Pengasuh Pondok Pesantren</strong></p>
              <div class="ttd-space"></div>
              <p style="font-weight: bold; text-decoration: underline;">KH. Maftuh Hidayatullah</p>
            </div>

            <div class="ttd-box">
              <p>Nganjuk, ${tglCetak}<br /><strong>Ketua Panitia PSB</strong></p>
              <div class="ttd-space"></div>
              <p style="font-weight: bold; text-decoration: underline;">Ustadz H. Ahmad Ridwan</p>
            </div>
          </div>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 400);
            };
          </script>
        </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  // 3. Cetak Biodata Formulir Pendaftaran Individual (PDF)
  const handlePrintSinglePDF = (santri: PendaftarItem) => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Harap izinkan pop-up peramban untuk mencetak dokumen formulir.");
      return;
    }

    const tglCetak = new Date().toLocaleDateString("id-ID", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    const htmlContent = `
      <!DOCTYPE html>
      <html lang="id">
        <head>
          <meta charset="utf-8" />
          <title>Biodata Pendaftaran Santri - ${santri.nama_lengkap}</title>
          <style>
            @page { size: A4 portrait; margin: 15mm; }
            body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color: #1e293b; margin: 0; padding: 0; }
            .kop { display: flex; align-items: center; justify-content: space-between; border-bottom: 3px double #0f172a; padding-bottom: 10px; margin-bottom: 16px; }
            .kop-text { text-align: center; flex: 1; }
            .kop-text h2 { margin: 0; font-size: 15px; font-weight: 800; color: #0037b0; }
            .kop-text h1 { margin: 2px 0; font-size: 18px; font-weight: 900; color: #0f172a; }
            .kop-text p { margin: 1px 0; font-size: 10.5px; color: #475569; }
            .title-box { text-align: center; margin-bottom: 20px; }
            .title-box h3 { margin: 0; font-size: 15px; font-weight: 900; text-decoration: underline; text-transform: uppercase; }
            .title-box p { margin: 4px 0 0 0; font-size: 11px; color: #64748b; font-family: monospace; font-weight: bold; }
            .section-header { background: #0037b0; color: white; padding: 5px 10px; font-size: 11px; font-weight: bold; text-transform: uppercase; border-radius: 4px; margin: 14px 0 8px 0; }
            .grid-table { width: 100%; border-collapse: collapse; margin-bottom: 10px; font-size: 11.5px; }
            .grid-table td { padding: 6px 8px; border-bottom: 1px solid #e2e8f0; }
            .grid-table td.label { width: 32%; color: #475569; font-weight: 600; }
            .grid-table td.value { width: 68%; color: #0f172a; font-weight: 600; }
            .berkas-status { display: flex; gap: 12px; margin-top: 6px; }
            .berkas-badge { padding: 4px 10px; border-radius: 6px; font-size: 10px; font-weight: bold; background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
            .ttd-container { display: flex; justify-content: space-between; margin-top: 36px; font-size: 11px; page-break-inside: avoid; }
            .ttd-box { width: 220px; text-align: center; }
            .ttd-space { height: 60px; }
            @media print {
              .no-print { display: none !important; }
              body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          <div class="no-print" style="background: #0037b0; color: white; padding: 10px 16px; text-align: center; font-size: 12px; font-weight: bold; margin-bottom: 16px; border-radius: 8px;">
            📄 Formulir Biodata Santri Siap Dicetak atau Disimpan sebagai PDF.
            <button onclick="window.print()" style="margin-left: 14px; padding: 5px 14px; font-weight: bold; background: white; color: #0037b0; border: none; border-radius: 6px; cursor: pointer;">Cetak / Simpan PDF</button>
          </div>

          <div class="kop">
            <div style="width: 60px; text-align: center;">
              <img src="${window.location.origin}/images/logo.png" style="width: 55px; height: 55px; object-fit: contain;" alt="Logo PPMH" />
            </div>
            <div class="kop-text">
              <h2>YAYASAN PONDOK PESANTREN MIFTAHUL HUDA</h2>
              <h1>PANITIA PENERIMAAN SANTRI BARU (PSB)</h1>
              <p>NSP: 510335180029 • Akta Notaris No. 64/2015</p>
              <p>Jl. Pesantren No. 01, Cerme Barat, Pace, Nganjuk, Jawa Timur • WA: 0813-3101-5036</p>
            </div>
            <div style="width: 60px;"></div>
          </div>

          <div class="title-box">
            <h3>FORMULIR BIODATA &amp; TANDA BUKTI PENDAFTARAN</h3>
            <p>NOMOR REGISTRASI: ${santri.nomor_resi}</p>
          </div>

          <div class="section-header">A. Data Pribadi Calon Santri</div>
          <table class="grid-table">
            <tr>
              <td class="label">Nama Lengkap Santri</td>
              <td class="value" style="font-size: 13px; font-weight: 800; color: #0037b0;">${santri.nama_lengkap}</td>
            </tr>
            <tr>
              <td class="label">Nomor Induk Kependudukan (NIK)</td>
              <td class="value" style="font-family: monospace;">${santri.nik}</td>
            </tr>
            <tr>
              <td class="label">Jenis Kelamin</td>
              <td class="value">${santri.jenis_kelamin === "L" ? "Laki-laki (Kang Santri)" : "Perempuan (Mbak Santri)"}</td>
            </tr>
            <tr>
              <td class="label">Program Jenjang Pilihan</td>
              <td class="value">${santri.jenjangLabel}</td>
            </tr>
            <tr>
              <td class="label">Asal Sekolah Sebelumnya</td>
              <td class="value">${santri.asal_sekolah}</td>
            </tr>
            <tr>
              <td class="label">Tanggal Pendaftaran Online</td>
              <td class="value">${santri.created_at}</td>
            </tr>
          </table>

          <div class="section-header">B. Data Orang Tua / Wali Santri</div>
          <table class="grid-table">
            <tr>
              <td class="label">Nama Orang Tua / Wali</td>
              <td class="value">${santri.nama_wali}</td>
            </tr>
            <tr>
              <td class="label">Nomor WhatsApp Aktif</td>
              <td class="value" style="font-family: monospace;">${santri.wa_wali}</td>
            </tr>
            <tr>
              <td class="label">Alamat Lengkap Domisili</td>
              <td class="value">${santri.alamat_lengkap}</td>
            </tr>
          </table>

          <div class="section-header">C. Berkas &amp; Status Seleksi</div>
          <table class="grid-table">
            <tr>
              <td class="label">Status Penerimaan Saat Ini</td>
              <td class="value" style="font-weight: 800; text-transform: uppercase;">
                ${
                  santri.status === "diterima"
                    ? "Resmi Diterima sebagai Santri"
                    : santri.status === "menunggu_pembayaran"
                    ? "Lolos Seleksi - Menunggu Administrasi / Infaq"
                    : santri.status === "ditolak"
                    ? "Belum Memenuhi Kualifikasi"
                    : "Menunggu Verifikasi Berkas & Ujian Wawancara"
                }
              </td>
            </tr>
            <tr>
              <td class="label">Kelengkapan Dokumen</td>
              <td class="value">
                <div class="berkas-status">
                  <span class="berkas-badge">✓ Kartu Keluarga</span>
                  <span class="berkas-badge">✓ Akta Kelahiran</span>
                  <span class="berkas-badge">✓ Pas Foto 3x4</span>
                </div>
              </td>
            </tr>
          </table>

          <div class="ttd-container">
            <div class="ttd-box">
              <p>Orang Tua / Wali Santri,</p>
              <div class="ttd-space"></div>
              <p style="font-weight: bold; text-decoration: underline;">( ${santri.nama_wali} )</p>
            </div>

            <div class="ttd-box">
              <p>Nganjuk, ${tglCetak}<br />Panitia Penerimaan Santri Baru,</p>
              <div class="ttd-space"></div>
              <p style="font-weight: bold; text-decoration: underline;">Ustadz H. Ahmad Ridwan</p>
            </div>
          </div>

          <script>
            window.onload = function() {
              setTimeout(function() {
                window.print();
              }, 400);
            };
          </script>
        </body>
      </html>
    `;

    printWindow.document.open();
    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };

  return (
    <div className="w-full flex flex-col gap-4 sm:gap-6">
      {/* 1. Header & Actions Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-2xs flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
              Manajemen Data Calon Santri Baru (PSB)
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Kelola, verifikasi berkas, ubah status penerimaan, dan hubungi wali santri
            </p>
          </div>

          {/* Dual Download Options: Excel (.csv) & PDF Rekap Resmi */}
          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            <button
              onClick={handleExportExcel}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-xs transition-all active:scale-[0.98] cursor-pointer"
              title="Unduh data pendaftar format spreadsheet Excel"
            >
              <FontAwesomeIcon icon={faFileExcel} className="w-3.5 h-3.5" />
              <span>Unduh Excel</span>
            </button>

            <button
              onClick={handleExportPDF}
              className="inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-xs shadow-xs transition-all active:scale-[0.98] cursor-pointer"
              title="Cetak atau simpan dokumen PDF rekap resmi dengan kop surat"
            >
              <FontAwesomeIcon icon={faFilePdf} className="w-3.5 h-3.5" />
              <span>Unduh PDF</span>
            </button>
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-1 border-t border-slate-100">
          {/* Search Input */}
          <div className="sm:col-span-6 relative">
            <FontAwesomeIcon icon={faMagnifyingGlass} className="w-3 h-3 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Cari nama santri, no resi, atau NIK..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition"
            />
          </div>

          {/* Jenjang Filter */}
          <div className="sm:col-span-3">
            <select
              value={filterJenjang}
              onChange={(e) => setFilterJenjang(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            >
              <option value="all">Semua Program Jenjang</option>
              <option value="pondok">Pondok Pesantren (Salafiyah)</option>
              <option value="mts">Madrasah Diniyah Salafiyah</option>
              <option value="madin">Madin &amp; TPQ</option>
              <option value="ma">MA Plus Keterampilan</option>
              <option value="ra">RA Plus Miftahul Huda</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="sm:col-span-3">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              <option value="all">Semua Status</option>
              <option value="pending">Menunggu Verifikasi</option>
              <option value="menunggu_pembayaran">Menunggu Pembayaran</option>
              <option value="diterima">Diterima</option>
              <option value="ditolak">Ditolak</option>
            </select>
          </div>
        </div>
      </div>

      {/* 2. Pendaftar Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase tracking-wider font-bold text-[10px] border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">No. Resi</th>
                <th className="px-4 py-3">Nama Santri & NIK</th>
                <th className="px-4 py-3">Jenjang</th>
                <th className="px-4 py-3">Wali & Kontak</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Berkas</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-slate-400">
                    Tidak ditemukan data pendaftar dengan kriteria pencarian ini.
                  </td>
                </tr>
              ) : (
                filteredData.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Resi */}
                    <td className="px-4 py-3 font-mono font-bold text-primary whitespace-nowrap">
                      {row.nomor_resi}
                    </td>

                    {/* Nama & NIK */}
                    <td className="px-4 py-3">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 text-xs">
                          {row.nama_lengkap}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono mt-0.5">
                          NIK: {row.nik} • {row.jenis_kelamin === "L" ? "L" : "P"}
                        </span>
                      </div>
                    </td>

                    {/* Jenjang */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-flex px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold text-[10px]">
                        {row.jenjangLabel}
                      </span>
                    </td>

                    {/* Wali & WhatsApp */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="flex flex-col">
                        <span className="font-semibold text-slate-800 text-xs">
                          {row.nama_wali}
                        </span>
                        <a
                          href={`https://wa.me/62${row.wa_wali.replace(/^0/, "")}?text=${encodeURIComponent(
                            `Assalamu'alaikum Bpk/Ibu ${row.nama_wali}, Panitia PSB Miftahul Huda Nganjuk mengonfirmasi pendaftaran ananda ${row.nama_lengkap} (Resi: ${row.nomor_resi}).`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10px] text-emerald-600 font-bold hover:underline inline-flex items-center gap-1 mt-0.5"
                        >
                          <FontAwesomeIcon icon={faWhatsapp} className="w-2.5 h-2.5" />
                          <span>{row.wa_wali}</span>
                        </a>
                      </div>
                    </td>

                    {/* Status Dropdown */}
                    <td className="px-4 py-3 whitespace-nowrap">
                      <select
                        value={row.status}
                        onChange={(e) =>
                          handleStatusChange(
                            row.id,
                            e.target.value as PendaftarItem["status"]
                          )
                        }
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border cursor-pointer focus:outline-none ${
                          row.status === "diterima"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-300"
                            : row.status === "menunggu_pembayaran"
                            ? "bg-blue-50 text-blue-700 border-blue-300"
                            : row.status === "ditolak"
                            ? "bg-red-50 text-red-700 border-red-300"
                            : "bg-amber-50 text-amber-700 border-amber-300"
                        }`}
                      >
                        <option value="pending">Menunggu Verifikasi</option>
                        <option value="menunggu_pembayaran">Menunggu Pembayaran</option>
                        <option value="diterima">Diterima</option>
                        <option value="ditolak">Ditolak</option>
                      </select>
                    </td>

                    {/* Berkas Preview Button */}
                    <td className="px-4 py-3 text-center whitespace-nowrap">
                      <button
                        onClick={() => setPreviewItem(row)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-50 text-primary hover:bg-primary hover:text-white transition-colors text-[11px] font-semibold"
                        title="Tinjau Berkas KK & Akta"
                      >
                        <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
                        <span>Lihat</span>
                      </button>
                    </td>

                    {/* Quick WhatsApp & Delete Actions */}
                    <td className="px-4 py-3 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`https://wa.me/62${row.wa_wali.replace(/^0/, "")}?text=${encodeURIComponent(
                            `Assalamu'alaikum Bpk/Ibu ${row.nama_wali}, terkait pendaftaran ananda ${row.nama_lengkap} (Resi: ${row.nomor_resi}) di Pondok Pesantren Miftahul Huda Nganjuk.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-all text-[11px] font-semibold"
                        >
                          <FontAwesomeIcon icon={faWhatsapp} className="w-3 h-3" />
                          <span>WA</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDelete(row.id, row.nama_lengkap)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Hapus Data"
                        >
                          <FontAwesomeIcon icon={faTrashCan} className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Modal Pop-up Preview Berkas */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider block">
                  Tinjau Berkas Santri
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                  {previewItem.nama_lengkap} ({previewItem.nomor_resi})
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {previewItem.jenjangLabel} • {previewItem.asal_sekolah}
                </p>
              </div>
              <button
                onClick={() => setPreviewItem(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
                aria-label="Tutup"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>
            </div>

            {/* Document Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Berkas KK */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-700">Kartu Keluarga</span>
                <div className="relative h-32 w-full rounded-xl overflow-hidden bg-slate-200">
                  <Image
                    src={previewItem.berkas_kk_url || "/images/gedung-madin.jpg"}
                    alt="Berkas KK"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3" />
                  <span>Terunggah Resmi</span>
                </span>
              </div>

              {/* Berkas Akta */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-700">Akta Kelahiran</span>
                <div className="relative h-32 w-full rounded-xl overflow-hidden bg-slate-200">
                  <Image
                    src={previewItem.berkas_akta_url || "/images/gedung-madin.jpg"}
                    alt="Berkas Akta"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3" />
                  <span>Terunggah Resmi</span>
                </span>
              </div>

              {/* Pas Foto Santri */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col gap-2">
                <span className="text-xs font-bold text-slate-700">Pas Foto 3x4</span>
                <div className="relative h-32 w-full rounded-xl overflow-hidden bg-slate-200">
                  <Image
                    src={previewItem.berkas_foto_url || "/images/santri-ngaji.png"}
                    alt="Pas Foto"
                    fill
                    className="object-cover"
                  />
                </div>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3" />
                  <span>Foto Santri</span>
                </span>
              </div>
            </div>

            {/* Detail Info */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Nama Wali:</span>
                <span className="font-semibold text-slate-800">{previewItem.nama_wali}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">WhatsApp Wali:</span>
                <span className="font-mono font-bold text-primary">{previewItem.wa_wali}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Alamat Lengkap:</span>
                <span className="font-semibold text-slate-800 text-right">{previewItem.alamat_lengkap}</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-100 flex-wrap">
              <button
                type="button"
                onClick={() => handlePrintSinglePDF(previewItem)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 text-xs font-bold transition-all cursor-pointer"
                title="Cetak formulir biodata santri ini sebagai PDF"
              >
                <FontAwesomeIcon icon={faFilePdf} className="w-3.5 h-3.5 text-red-600" />
                <span>Cetak Biodata Santri (PDF)</span>
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setPreviewItem(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors"
                >
                  Tutup Pratinjau
                </button>
                <button
                  onClick={() => {
                    handleStatusChange(previewItem.id, "diterima");
                    setPreviewItem(null);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors shadow-xs"
                >
                  Terima Pendaftar Ini
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

