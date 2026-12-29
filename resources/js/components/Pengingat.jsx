import { useState } from "react";
import { Link } from "@inertiajs/react";
import { addMonths, differenceInCalendarDays, parseISO } from "date-fns";
import { Car, ChevronRight, Wrench } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const hariLagi = (tanggal) => differenceInCalendarDays(tanggal, new Date());

// kumpulkan semua pengingat (servis, pajak, STNK) jadi satu daftar
function kumpulkan(assets) {
    const daftar = [];

    assets.forEach((a) => {
        if (a.interval_servis) {
            const terakhir = a.riwayat_servis[0];
            const sisa = terakhir
                ? hariLagi(
                      addMonths(parseISO(terakhir.tanggal), a.interval_servis),
                  )
                : 0;

            if (sisa <= 14) {
                daftar.push({
                    asset: a,
                    jenis: "Servis",
                    judul: a.nama_barang,
                    sisa,
                    baru: !terakhir,
                });
            }
        }

        if (a.kategori !== "KENDARAAN") return;

        [
            ["Pajak tahunan", a.jatuh_tempo_pajak],
            ["STNK 5 tahunan", a.masa_stnk],
        ].forEach(([jenis, tanggal]) => {
            if (!tanggal) return;
            const sisa = hariLagi(parseISO(tanggal));

            if (sisa <= 30) {
                daftar.push({
                    asset: a,
                    jenis,
                    judul: a.no_polisi || a.nama_barang,
                    sisa,
                });
            }
        });
    });

    return daftar.sort((a, b) => a.sisa - b.sisa); // paling mendesak di atas
}

function teksWaktu({ sisa, baru }) {
    if (baru) return "Belum dicatat";
    if (sisa < 0) return `Telat ${-sisa} hari`;
    if (sisa === 0) return "Hari ini";
    return `${sisa} hari lagi`;
}

export default function Pengingat({ assets, basePath }) {
    const [semua, setSemua] = useState(false);
    const daftar = kumpulkan(assets);

    if (daftar.length === 0) return null;

    const tampil = semua ? daftar : daftar.slice(0, 3);

    return (
        <section className="mb-4">
            <h2 className="mb-1.5 px-4 text-[13px] text-muted-foreground">
                Pengingat ({daftar.length})
            </h2>

            <Card className="gap-0 overflow-hidden py-0">
                <ul className="divide-y">
                    {tampil.map((p) => {
                        const pajak = p.jenis !== "Servis";
                        const Ikon = pajak ? Car : Wrench;

                        return (
                            <li key={p.asset.id + p.jenis}>
                                <Link
                                    href={`${basePath}/${p.asset.kode_aset}`}
                                    className="flex min-h-14 items-center gap-3 px-4 py-2.5 transition-colors active:bg-black/5"
                                >
                                    <span
                                        className={cn(
                                            "grid size-8 shrink-0 place-items-center rounded-[8px] text-white",
                                            pajak
                                                ? "bg-[#007aff]"
                                                : "bg-[#ff9500]",
                                        )}
                                    >
                                        <Ikon className="size-4" />
                                    </span>

                                    <span className="min-w-0 flex-1">
                                        <span className="block truncate text-[15px] font-medium">
                                            {p.judul}
                                        </span>
                                        <span className="block truncate text-[13px] text-muted-foreground">
                                            {p.jenis} ·{" "}
                                            {p.asset.ruangan ||
                                                p.asset.kode_aset}
                                        </span>
                                    </span>

                                    <span
                                        className={cn(
                                            "shrink-0 text-[13px] tabular-nums",
                                            p.sisa <= 7 && !p.baru
                                                ? "font-medium text-[#d70015]"
                                                : "text-muted-foreground",
                                        )}
                                    >
                                        {teksWaktu(p)}
                                    </span>
                                    <ChevronRight className="size-4 shrink-0 text-muted-foreground/60" />
                                </Link>
                            </li>
                        );
                    })}
                </ul>

                {daftar.length > 3 && (
                    <button
                        type="button"
                        onClick={() => setSemua(!semua)}
                        className="min-h-11 w-full border-t text-[15px] text-primary active:bg-black/5"
                    >
                        {semua
                            ? "Tampilkan lebih sedikit"
                            : `Lihat semua (${daftar.length})`}
                    </button>
                )}
            </Card>
        </section>
    );
}
