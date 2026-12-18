import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SelectField from "@/components/SelectField";

// Menyusun nomor halaman, contoh: [1, '...', 4, 5, 6, '...', 35]
export function daftarHalaman(aktif, total) {
    const nomor = [...new Set([1, total, aktif - 1, aktif, aktif + 1])]
        .filter((n) => n >= 1 && n <= total)
        .sort((a, b) => a - b);

    const hasil = [];

    nomor.forEach((n, i) => {
        if (i > 0) {
            const selisih = n - nomor[i - 1];

            if (selisih === 2) hasil.push(n - 1); // hanya terlewat satu angka, tampilkan saja
            if (selisih > 2) hasil.push("...");
        }
        hasil.push(n);
    });

    return hasil;
}

export default function Pagination({
    halaman,
    totalHalaman,
    setHalaman,
    total,
    awal,
    perHalaman,
    setPerHalaman,
}) {
    const akhir = Math.min(awal + perHalaman, total);

    function pindah(n) {
        setHalaman(n);
        window.scrollTo(0, 0);
    }

    return (
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[13px] text-muted-foreground">
                {total === 0
                    ? "Tidak ada barang"
                    : `Menampilkan ${awal + 1}–${akhir} dari ${total} barang`}
            </p>

            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                    <span className="hidden text-[13px] text-muted-foreground sm:inline">
                        Baris
                    </span>
                    <div className="w-20">
                        <SelectField
                            options={["10", "25", "50"]}
                            value={String(perHalaman)}
                            onChange={(v) => setPerHalaman(Number(v))}
                        />
                    </div>
                </div>

                <div className="flex items-center gap-1">
                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Halaman sebelumnya"
                        disabled={halaman === 1}
                        onClick={() => pindah(halaman - 1)}
                    >
                        <ChevronLeft className="size-4" />
                    </Button>

                    {/* nomor halaman di layar lebar, "x / y" di HP */}
                    <div className="hidden items-center gap-1 sm:flex">
                        {daftarHalaman(halaman, totalHalaman).map((n, i) =>
                            n === "..." ? (
                                <span
                                    key={`titik-${i}`}
                                    className="px-1 text-muted-foreground"
                                >
                                    …
                                </span>
                            ) : (
                                <Button
                                    key={n}
                                    size="sm"
                                    variant={
                                        n === halaman ? "default" : "ghost"
                                    }
                                    className="min-w-9 tabular-nums"
                                    aria-current={
                                        n === halaman ? "page" : undefined
                                    }
                                    onClick={() => pindah(n)}
                                >
                                    {n}
                                </Button>
                            ),
                        )}
                    </div>
                    <span className="px-2 text-[13px] tabular-nums text-muted-foreground sm:hidden">
                        {halaman} / {totalHalaman}
                    </span>

                    <Button
                        variant="outline"
                        size="icon"
                        aria-label="Halaman berikutnya"
                        disabled={halaman === totalHalaman}
                        onClick={() => pindah(halaman + 1)}
                    >
                        <ChevronRight className="size-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
