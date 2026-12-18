import { useEffect, useState } from "react";

// items       = data yang sudah difilter
// perHalaman  = jumlah baris per halaman
// resetKeys   = daftar nilai yang kalau berubah, halaman kembali ke 1 (filter, pencarian, dll.)
export default function usePagination(items, perHalaman, resetKeys = []) {
    const [halaman, setHalaman] = useState(1);

    useEffect(() => {
        setHalaman(1);
    }, resetKeys);

    const totalHalaman = Math.max(1, Math.ceil(items.length / perHalaman));
    const halamanAktif = Math.min(halaman, totalHalaman);
    const awal = (halamanAktif - 1) * perHalaman;

    return {
        halaman: halamanAktif,
        setHalaman,
        totalHalaman,
        awal,
        dataHalaman: items.slice(awal, awal + perHalaman),
    };
}
