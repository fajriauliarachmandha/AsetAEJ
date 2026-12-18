import { Link } from "@inertiajs/react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ConditionBadge from "@/components/ConditionBadge";
import StatusBadge from "@/components/StatusBadge";
import { cn } from "@/lib/utils";

// Tampilan daftar baris untuk HP. Props-nya sama dengan AssetTable.
export default function AssetList({
    assets,
    basePath,
    onEdit,
    selectedIds = [],
    onToggle,
    onToggleAll,
}) {
    const selectable = Boolean(onToggle);
    const allSelected =
        assets.length > 0 &&
        assets.every((a) => selectedIds.includes(a.kode_aset));

    if (assets.length === 0) {
        return (
            <Card className="py-10 text-center text-sm text-muted-foreground md:hidden">
                Tidak ada barang yang cocok.
            </Card>
        );
    }

    return (
        <Card className="gap-0 overflow-hidden py-0 md:hidden">
            {selectable && (
                <label className="flex min-h-11 items-center gap-3 border-b px-4 text-[13px] text-muted-foreground">
                    <input
                        type="checkbox"
                        className="size-5 accent-primary"
                        checked={allSelected}
                        onChange={(e) => onToggleAll(e.target.checked)}
                    />
                    Pilih semua di halaman ini
                </label>
            )}

            <ul className="divide-y">
                {assets.map((asset) => {
                    const terpilih = selectedIds.includes(asset.kode_aset);

                    return (
                        <li
                            key={asset.kode_aset}
                            className={cn(terpilih && "bg-primary/5")}
                        >
                            <div className="flex items-stretch">
                                {selectable && (
                                    <label className="flex shrink-0 items-center pl-4 pr-2">
                                        <input
                                            type="checkbox"
                                            className="size-5 accent-primary"
                                            aria-label={`Pilih ${asset.nama_barang}`}
                                            checked={terpilih}
                                            onChange={() =>
                                                onToggle(asset.kode_aset)
                                            }
                                        />
                                    </label>
                                )}

                                <Link
                                    href={`${basePath}/${asset.kode_aset}`}
                                    className="flex min-w-0 flex-1 items-center gap-3 px-4 py-3 transition-colors active:bg-black/5"
                                >
                                    <div className="min-w-0 flex-1">
                                        <p className="line-clamp-2 font-medium leading-snug">
                                            {asset.nama_barang}
                                        </p>
                                        <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
                                            {asset.kode_aset} ·{" "}
                                            {asset.ruangan ||
                                                "Lokasi belum diisi"}
                                        </p>
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            <ConditionBadge
                                                kondisi={asset.kondisi}
                                            />
                                            <StatusBadge
                                                status={
                                                    asset.status_kelengkapan
                                                }
                                            />
                                        </div>
                                    </div>
                                    <ChevronRight className="size-5 shrink-0 text-muted-foreground/50" />
                                </Link>
                            </div>

                            {onEdit && (
                                <div className="px-4 pb-3">
                                    <Button
                                        className="w-full"
                                        variant={
                                            asset.status_kelengkapan ===
                                            "Belum Dilengkapi"
                                                ? "default"
                                                : "secondary"
                                        }
                                        onClick={() => onEdit(asset)}
                                    >
                                        {asset.status_kelengkapan ===
                                        "Belum Dilengkapi"
                                            ? "Lengkapi Data"
                                            : "Edit"}
                                    </Button>
                                </div>
                            )}
                        </li>
                    );
                })}
            </ul>
        </Card>
    );
}
