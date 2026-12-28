import { jsPDF } from "jspdf";
import { autoTable } from "jspdf-autotable";
import { formatDate } from "@/lib/format";

const KONDISI_RUSAK = ["Rusak ringan", "Tidak berfungsi"];
const WARNA_HEADER = [55, 65, 81];

// Hitung jumlah barang per lokasi
function rekapPerLokasi(assets) {
    const kelompok = {};

    assets.forEach((a) => {
        const lokasi = a.ruangan || "(Belum ada lokasi)";
        if (!kelompok[lokasi]) kelompok[lokasi] = [];
        kelompok[lokasi].push(a);
    });

    return Object.keys(kelompok)
        .sort()
        .map((lokasi) => {
            const items = kelompok[lokasi];

            return [
                lokasi,
                items.length,
                items.filter((a) => a.kondisi === "Baik").length,
                items.filter((a) => KONDISI_RUSAK.includes(a.kondisi)).length,
                items.filter((a) => a.status_kelengkapan === "Belum Dilengkapi")
                    .length,
            ];
        });
}

// Judul bagian. Kalau sisa halaman sempit, pindah ke halaman baru.
function judulBagian(doc, teks, y) {
    if (y > 175) {
        doc.addPage();
        y = 18;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(teks, 14, y);

    return y + 3;
}

export function buatPdf(assets, lingkup) {
    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
    });
    const hariIni = new Date().toLocaleDateString("en-CA");
    const hitung = (kondisi) =>
        assets.filter((a) => a.kondisi === kondisi).length;
    const rusak = assets.filter((a) => KONDISI_RUSAK.includes(a.kondisi));
    const belumLengkap = assets.filter(
        (a) => a.status_kelengkapan === "Belum Dilengkapi",
    );

    // Judul laporan
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("LAPORAN INVENTARIS BARANG GENERAL AFFAIR", 14, 18);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Cakupan lokasi: ${lingkup}`, 14, 25);
    doc.text(`Tanggal laporan: ${formatDate(hariIni)}`, 14, 30);

    // 1. Ringkasan kondisi
    let y = judulBagian(doc, "1. Ringkasan Kondisi", 38);

    autoTable(doc, {
        startY: y,
        head: [["Keterangan", "Jumlah"]],
        body: [
            ["Total barang", assets.length],
            ["Kondisi Baik", hitung("Baik")],
            ["Rusak ringan", hitung("Rusak ringan")],
            ["Tidak berfungsi", hitung("Tidak berfungsi")],
            ["Belum diperiksa", hitung("Belum diperiksa")],
            ["Data belum dilengkapi", belumLengkap.length],
        ],
        theme: "grid",
        headStyles: { fillColor: WARNA_HEADER },
        tableWidth: 90,
    });

    // 2. Rekap per lokasi
    y = judulBagian(doc, "2. Rekap per Lokasi", doc.lastAutoTable.finalY + 10);

    autoTable(doc, {
        startY: y,
        head: [["Lokasi", "Total", "Baik", "Rusak", "Belum Dilengkapi"]],
        body: rekapPerLokasi(assets),
        theme: "grid",
        headStyles: { fillColor: WARNA_HEADER },
    });

    // 3. Barang yang perlu penanganan
    y = judulBagian(
        doc,
        "3. Barang yang Perlu Penanganan",
        doc.lastAutoTable.finalY + 10,
    );

    if (rusak.length === 0) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text("Tidak ada barang yang perlu penanganan.", 14, y + 5);
    } else {
        autoTable(doc, {
            startY: y,
            head: [
                [
                    "No",
                    "Kode Aset",
                    "Nama Barang",
                    "Lokasi Aktual",
                    "Kondisi",
                    "Catatan",
                ],
            ],
            body: rusak.map((a, i) => [
                i + 1,
                a.kode_aset,
                a.nama_barang,
                a.ruangan || "-",
                a.kondisi,
                a.catatan || "-",
            ]),
            theme: "grid",
            headStyles: { fillColor: WARNA_HEADER },
        });
    }

    // 4. Pemegang inventaris kantor dan mesin
    const dipegang = assets.filter(
        (a) =>
            (["INVENTARIS KANTOR", "KENDARAAN"].includes(a.kategori) &&
                a.pemegang) ||
            (a.kategori === "MESIN" && (a.pt_pemegang || a.pic)),
    );

    if (dipegang.length > 0) {
        // kalau bagian 3 kosong, lanjut di bawah tulisannya
        const bawah = rusak.length === 0 ? y + 5 : doc.lastAutoTable.finalY;
        y = judulBagian(doc, "4. Pemegang Barang", bawah + 10);

        autoTable(doc, {
            startY: y,
            head: [["Kode Aset", "Nama Barang", "Pemegang / PT", "PIC"]],
            body: dipegang.map((a) => [
                a.kode_aset,
                a.nama_barang,
                (a.kategori === "MESIN" ? a.pt_pemegang : a.pemegang) || "-",
                (a.kategori === "MESIN" && a.pic) || "-",
            ]),
            theme: "grid",
            headStyles: { fillColor: WARNA_HEADER },
        });
    }

    // Nomor halaman di setiap halaman
    const totalHalaman = doc.getNumberOfPages();

    for (let i = 1; i <= totalHalaman; i++) {
        doc.setPage(i);
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.text(`Halaman ${i} dari ${totalHalaman}`, 283, 204, {
            align: "right",
        });
    }

    return doc;
}

export function eksporPdf(assets, lingkup) {
    const hariIni = new Date().toLocaleDateString("en-CA");

    buatPdf(assets, lingkup).save(`Laporan-Inventaris-GA-${hariIni}.pdf`);
}
