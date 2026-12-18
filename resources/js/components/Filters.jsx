import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

const conditionItems = [
    { value: "semua", label: "Semua Kondisi" },
    { value: "Baik", label: "Baik" },
    { value: "Rusak ringan", label: "Rusak ringan" },
    { value: "Tidak berfungsi", label: "Tidak berfungsi" },
    { value: "Belum diperiksa", label: "Belum diperiksa" },
];

export default function Filters({
    rooms,
    search,
    setSearch,
    room,
    setRoom,
    condition,
    setCondition,
}) {
    const roomItems = [
        { value: "semua", label: "Semua Ruangan" },
        ...rooms.map((r) => ({ value: r, label: r })),
    ];

    return (
        <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative sm:max-w-xs sm:flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder="Cari nama atau kode barang..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                />
            </div>

            <Select
                items={roomItems}
                value={room || "semua"}
                onValueChange={(v) => setRoom(v === "semua" ? "" : v)}
            >
                <SelectTrigger className="w-full sm:w-52">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {roomItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Select
                items={conditionItems}
                value={condition || "semua"}
                onValueChange={(v) => setCondition(v === "semua" ? "" : v)}
            >
                <SelectTrigger className="w-full sm:w-44">
                    <SelectValue />
                </SelectTrigger>
                <SelectContent>
                    {conditionItems.map((item) => (
                        <SelectItem key={item.value} value={item.value}>
                            {item.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
