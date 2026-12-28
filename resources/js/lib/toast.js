import { useSyncExternalStore } from "react";

let daftar = [];
let nomorBerikut = 1;
const pendengar = new Set();

function kabari() {
    pendengar.forEach((fungsi) => fungsi());
}

function tambah(mood, judul, isi = "", durasi) {
    const sekarang = Date.now();

    // pesan yang sama dalam 1 detik dianggap satu (mencegah toast dobel)
    const kembar = daftar.find(
        (t) =>
            t.mood === mood &&
            t.judul === judul &&
            t.isi === isi &&
            sekarang - t.waktu < 1000,
    );
    if (kembar) return kembar.id;

    const id = nomorBerikut++;

    // paling banyak 4 toast tampil sekaligus, yang paling lama dibuang
    daftar = [
        ...daftar,
        {
            id,
            mood,
            judul,
            isi,
            waktu: sekarang,
            durasi: durasi ?? (mood === "error" ? 6000 : 4000),
        },
    ].slice(-4);

    kabari();
    return id;
}

export function tutupToast(id) {
    daftar = daftar.filter((t) => t.id !== id);
    kabari();
}

// Dipanggil dari mana saja: toast.success("Berhasil", "Barang disimpan.")
export const toast = {
    success: (judul, isi, durasi) => tambah("success", judul, isi, durasi),
    error: (judul, isi, durasi) => tambah("error", judul, isi, durasi),
    warning: (judul, isi, durasi) => tambah("warning", judul, isi, durasi),
    info: (judul, isi, durasi) => tambah("info", judul, isi, durasi),
};

// Dipakai komponen Toaster untuk membaca daftar toast
export function useToasts() {
    return useSyncExternalStore(
        (fungsi) => {
            pendengar.add(fungsi);
            return () => pendengar.delete(fungsi);
        },
        () => daftar,
    );
}
