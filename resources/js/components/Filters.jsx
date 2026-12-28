import { useState } from "react";
import { Check, Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import BottomDrawer from "@/components/BottomDrawer";
import { cn } from "@/lib/utils";

const conditionItems = [
    { value: "semua", label: "Semua Kondisi" },
    { value: "Baik", label: "Baik" },
    { value: "Rusak ringan", label: "Rusak ringan" },
    { value: "Tidak berfungsi", label: "Tidak berfungsi" },
    { value: "Belum diperiksa", label: "Belum diperiksa" },
];

// Dropdown biasa, dipakai di layar lebar
function Pilihan({ items, value, onChange, className }) {
    return (
        <Select
            items={items}
            value={value || "semua"}
            onValueChange={(v) => onChange(v === "semua" ? "" : v)}
        >
            <SelectTrigger className={className}>
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                {items.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                        {item.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}

export default function Filters({
    rooms,
    search,
    setSearch,
    room,
    setRoom,
    condition,
    setCondition,
}) {
    const [buka, setBuka] = useState(false);
    const [cariLokasi, setCariLokasi] = useState("");

    const roomItems = [
        { value: "semua", label: "Semua Ruangan" },
        ...rooms.map((r) => ({ value: r, label: r })),
    ];
    const lokasiCocok = rooms.filter((r) =>
        r.toLowerCase().includes(cariLokasi.toLowerCase()),
    );
    const jumlahAktif = [room, condition].filter(Boolean).length;

    function tutup() {
        setBuka(false);
        setCariLokasi("");
    }

    return (
        <div className="flex gap-2">
            <div className="relative min-w-0 flex-1 md:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Cari nama atau kode barang..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                />
            </div>

            {/* HP: satu tombol filter, angkanya = jumlah filter aktif */}
            <Button
                variant={jumlahAktif ? "default" : "secondary"}
                className="shrink-0 md:hidden"
                aria-label="Filter"
                onClick={() => setBuka(true)}
            >
                <SlidersHorizontal className="size-4" />
                {jumlahAktif > 0 && jumlahAktif}
            </Button>

            {/* layar lebar: dua dropdown seperti sebelumnya */}
            <div className="hidden gap-2 md:flex">
                <Pilihan
                    items={roomItems}
                    value={room}
                    onChange={setRoom}
                    className="w-52"
                />
                <Pilihan
                    items={conditionItems}
                    value={condition}
                    onChange={setCondition}
                    className="w-44"
                />
            </div>

            <BottomDrawer open={buka} onClose={tutup} labelledBy="judul-filter">
                <h2
                    id="judul-filter"
                    className="mb-3 text-center text-[17px] font-semibold"
                >
                    Filter
                </h2>

                <p className="mb-2 text-[13px] text-muted-foreground">
                    Kondisi
                </p>
                <div className="mb-4 flex flex-wrap gap-2">
                    {conditionItems.map((item) => {
                        const aktif = (condition || "semua") === item.value;

                        return (
                            <button
                                key={item.value}
                                type="button"
                                aria-pressed={aktif}
                                onClick={() =>
                                    setCondition(
                                        item.value === "semua"
                                            ? ""
                                            : item.value,
                                    )
                                }
                                className={cn(
                                    "min-h-9 rounded-full px-4 text-[13px] font-medium transition-transform active:scale-[0.97]",
                                    aktif
                                        ? "bg-primary text-primary-foreground"
                                        : "bg-black/5",
                                )}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                <p className="mb-2 text-[13px] text-muted-foreground">Lokasi</p>
                <Input
                    placeholder="Cari lokasi..."
                    value={cariLokasi}
                    onChange={(e) => setCariLokasi(e.target.value)}
                />
                <ul className="mt-2 h-[32vh] divide-y overflow-y-auto overscroll-contain">
                    {["", ...lokasiCocok].map((r) => (
                        <li key={r || "semua"}>
                            <button
                                type="button"
                                aria-pressed={room === r}
                                onClick={() => setRoom(r)}
                                className="flex min-h-11 w-full items-center justify-between gap-3 px-1 text-left text-[15px] active:opacity-60"
                            >
                                {r || "Semua Ruangan"}
                                {room === r && (
                                    <Check className="size-4 shrink-0 text-primary" />
                                )}
                            </button>
                        </li>
                    ))}
                </ul>

                <div className="mt-3 grid grid-cols-2 gap-2">
                    <Button
                        variant="secondary"
                        onClick={() => {
                            setRoom("");
                            setCondition("");
                        }}
                    >
                        Reset
                    </Button>
                    <Button onClick={tutup}>Selesai</Button>
                </div>
            </BottomDrawer>
        </div>
    );
}
