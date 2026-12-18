import { readSheet } from "read-excel-file/browser";

// Kolom yang wajib ada di file Finance (Keterangan dan Masa Manfaat boleh kosong/tidak ada)
const KOLOM_WAJIB = [
    "No Asset",
    "Asset",
    "Kelompok",
    "Tanggal Perolehan",
    "Lokasi/User",
];

function teks(nilai) {
    return nilai === null || nilai === undefined ? "" : String(nilai).trim();
}

// Sel tanggal Excel -> teks 'yyyy-MM-dd'
function tanggal(nilai) {
    if (nilai instanceof Date) return nilai.toISOString().slice(0, 10);

    const t = teks(nilai);
    return /^\d{4}-\d{2}-\d{2}/.test(t) ? t.slice(0, 10) : "";
}

// rows = isi sheet (array of array). Baris pertama adalah header.
export function olahBaris(rows, kodeSudahAda = []) {
    if (!rows || rows.length === 0) throw new Error("File kosong.");

    const header = rows[0].map(teks);
    const kurang = KOLOM_WAJIB.filter((k) => !header.includes(k));
    if (kurang.length > 0) {
        throw new Error(`Kolom tidak ditemukan: ${kurang.join(", ")}`);
    }

    // ambil isi sel berdasarkan nama kolom, jadi urutan kolom di Excel bebas
    const ambil = (baris, nama) => baris[header.indexOf(nama)];

    const sudahAda = new Set(kodeSudahAda);
    const hasil = [];

    rows.slice(1).forEach((baris) => {
        const kode = teks(ambil(baris, "No Asset"));
        const nama = teks(ambil(baris, "Asset"));

        if (kode === "" && nama === "") return; // baris kosong, abaikan

        let status = "baru";
        if (kode === "" || nama === "") status = "tidak valid";
        else if (sudahAda.has(kode)) status = "sudah ada";

        // kode yang baru dibaca dicatat, supaya kode dobel di dalam file juga ketahuan
        if (status === "baru") sudahAda.add(kode);

        hasil.push({
            status,
            asset: {
                kode_aset: kode,
                nama_barang: nama,
                kategori: teks(ambil(baris, "Kelompok")).toUpperCase(),
                tanggal_perolehan: tanggal(ambil(baris, "Tanggal Perolehan")),
                lokasi_awal: teks(ambil(baris, "Lokasi/User")),
                ruangan: "",
                kondisi: "Belum diperiksa",
                status_label: "Belum diperiksa",
                masa_manfaat: teks(ambil(baris, "Masa Manfaat")),
                catatan: teks(ambil(baris, "Keterangan")),
                status_kelengkapan: "Belum Dilengkapi",
                riwayat_servis: [],
                foto: "",
            },
        });
    });

    return hasil;
}

export async function bacaFileFinance(file, kodeSudahAda) {
    const rows = await readSheet(file, { worker: false });
    return olahBaris(rows, kodeSudahAda);
}
