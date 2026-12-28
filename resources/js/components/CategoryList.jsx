import { Card } from "@/components/ui/card";
import IssueBadges from "@/components/IssueBadges";

// "INVENTARIS KANTOR" -> "Inventaris Kantor"
function judul(nama) {
    return nama.toLowerCase().replace(/\b\w/g, (huruf) => huruf.toUpperCase());
}

export default function CategoryList({ kategori }) {
    return (
        <Card className="gap-0 py-0">
            <ul className="divide-y">
                {kategori.map((item) => (
                    <li
                        key={item.name}
                        className="flex flex-col gap-1.5 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                    >
                        <div className="min-w-0">
                            <p className="truncate font-medium">
                                {judul(item.name)}
                            </p>
                            <p className="text-[13px] text-muted-foreground">
                                {item.total} barang
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap gap-1.5">
                            <IssueBadges
                                rusak={item.rusak}
                                belumLengkap={item.belum_lengkap}
                                aman
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </Card>
    );
}
