import writeExcelFile from "write-excel-file/browser";
import { formatDate } from "@/lib/format";

const KONDISI_RUSAK = ["Rusak ringan", "Tidak berfungsi"];

const NAMA_KOLOM = [
    "No",
    "Kode Aset",
    "Nama Barang",
    "Kategori",
    "Lokasi Awal",
    "Lokasi Aktual",
    "Nama Pemegang",
    "PT Pemegang",
    "PIC",
    "Tanggal Perolehan",
    "Masa Manfaat",
    "Kondisi",
    "Status Label",
    "Status Data",
    "Jumlah Servis",
    "Catatan",
];

const LEBAR_KOLOM = [
    5, 16, 42, 20, 28, 28, 24, 28, 20, 20, 14, 16, 16, 18, 14, 40,
].map((width) => ({ width }));

function judul(teks) {
    return { value: teks, fontWeight: "bold", backgroundColor: "#e5e7eb" };
}

// 1 baris tabel = 1 barang
function barisBarang(asset, nomor) {
    return [
        nomor,
        asset.kode_aset,
        asset.nama_barang,
        asset.kategori,
        asset.lokasi_awal || "-",
        asset.ruangan || "-",
        asset.pemegang || "-",
        asset.pt_pemegang || "-",
        asset.pic || "-",
        asset.tanggal_perolehan ? formatDate(asset.tanggal_perolehan) : "-",
        asset.masa_manfaat || "-",
        asset.kondisi,
        asset.status_label,
        asset.status_kelengkapan,
        asset.riwayat_servis.length,
        asset.catatan || "-",
    ];
}

function tabelBarang(daftar) {
    return [
        NAMA_KOLOM.map(judul),
        ...daftar.map((asset, i) => barisBarang(asset, i + 1)),
    ];
}

// Menyusun isi file: 3 lembar (sheet)
export function buatLembar(assets, lingkup) {
    const hitung = (kondisi) =>
        assets.filter((a) => a.kondisi === kondisi).length;
    const rusak = assets.filter((a) => KONDISI_RUSAK.includes(a.kondisi));
    const belumLengkap = assets.filter(
        (a) => a.status_kelengkapan === "Belum Dilengkapi",
    );

    // tanggal hari ini (zona waktu lokal) dalam bentuk yyyy-MM-dd
    const hariIni = new Date().toLocaleDateString("en-CA");

    const ringkasan = [
        [
            {
                value: "LAPORAN INVENTARIS BARANG GENERAL AFFAIR",
                fontWeight: "bold",
            },
            null,
        ],
        ["Cakupan lokasi", lingkup],
        ["Tanggal laporan", formatDate(hariIni)],
        [null, null],
        [judul("Keterangan"), judul("Jumlah")],
        ["Total barang", assets.length],
        ["Kondisi Baik", hitung("Baik")],
        ["Rusak ringan", hitung("Rusak ringan")],
        ["Tidak berfungsi", hitung("Tidak berfungsi")],
        ["Belum diperiksa", hitung("Belum diperiksa")],
        ["Data belum dilengkapi", belumLengkap.length],
    ];

    return [
        {
            sheet: "Ringkasan",
            data: ringkasan,
            columns: [{ width: 28 }, { width: 40 }],
        },
        {
            sheet: "Daftar Aset",
            data: tabelBarang(assets),
            columns: LEBAR_KOLOM,
            stickyRowsCount: 1,
        },
        {
            sheet: "Perlu Penanganan",
            data: tabelBarang(rusak),
            columns: LEBAR_KOLOM,
            stickyRowsCount: 1,
        },
    ];
}

export async function eksporExcel(assets, lingkup) {
    const hariIni = new Date().toLocaleDateString("en-CA");

    await writeExcelFile(buatLembar(assets, lingkup)).toFile(
        `Laporan-Inventaris-GA-${hariIni}.xlsx`,
    );
}
