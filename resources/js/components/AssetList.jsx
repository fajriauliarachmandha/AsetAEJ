import { useState } from "react";
import { Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import ConditionBadge from "@/components/ConditionBadge";
import StatusBadge from "@/components/StatusBadge";
import SwipeRow from "@/components/SwipeRow";
import { cn } from "@/lib/utils";

// Tampilan daftar baris untuk HP. Props-nya sama dengan AssetTable.
export default function AssetList({
    assets,
    basePath,
    onEdit,
    onDelete,
    selectedIds = [],
    onToggle,
    onToggleAll,
}) {
    // kode barang yang barisnya sedang terungkap tombol hapusnya
    const [bukaKode, setBukaKode] = useState(null);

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

            {onDelete && (
                <p className="border-b px-4 py-2 text-[12px] text-muted-foreground">
                    Geser baris ke kiri untuk menghapus
                </p>
            )}

            <ul className="divide-y">
                {assets.map((asset) => {
                    const terpilih = selectedIds.includes(asset.kode_aset);
                    const belumLengkap =
                        asset.status_kelengkapan === "Belum Dilengkapi";
                    // "Belum diperiksa" sudah tercakup oleh "Belum Dilengkapi"
                    const tampilKondisi = asset.kondisi !== "Belum diperiksa";

                    const isi = (
                        <div className="flex items-center gap-3 px-4 py-3">
                            {selectable && (
                                <label className="flex shrink-0 items-center py-2">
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

                            {/* ketuk bagian ini untuk membuka detail */}
                            <Link
                                href={`${basePath}/${asset.kode_aset}`}
                                className="block min-w-0 flex-1 transition-opacity active:opacity-60"
                            >
                                <p className="line-clamp-2 text-[15px] font-medium leading-snug">
                                    {asset.nama_barang}
                                </p>
                                <p className="mt-0.5 truncate text-[13px] text-muted-foreground">
                                    {asset.kode_aset} ·{" "}
                                    {asset.ruangan || "Lokasi belum diisi"}
                                </p>

                                {(tampilKondisi || belumLengkap) && (
                                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                                        {tampilKondisi && (
                                            <ConditionBadge
                                                kondisi={asset.kondisi}
                                            />
                                        )}
                                        {belumLengkap && (
                                            <StatusBadge
                                                status={
                                                    asset.status_kelengkapan
                                                }
                                            />
                                        )}
                                    </div>
                                )}
                            </Link>

                            {onEdit && (
                                <Button
                                    size="sm"
                                    variant={
                                        belumLengkap ? "default" : "secondary"
                                    }
                                    className="shrink-0 rounded-full px-4"
                                    onClick={() => onEdit(asset)}
                                >
                                    {belumLengkap ? "Lengkapi" : "Edit"}
                                </Button>
                            )}
                        </div>
                    );

                    // Admin: baris digeser ke kiri untuk menghapus
                    if (onDelete) {
                        return (
                            <li key={asset.kode_aset}>
                                <SwipeRow
                                    label="Hapus"
                                    terbuka={bukaKode === asset.kode_aset}
                                    onBuka={() => setBukaKode(asset.kode_aset)}
                                    onTutup={() =>
                                        setBukaKode((kode) =>
                                            kode === asset.kode_aset
                                                ? null
                                                : kode,
                                        )
                                    }
                                    onAction={() => onDelete(asset)}
                                >
                                    {isi}
                                </SwipeRow>
                            </li>
                        );
                    }

                    // Staf: baris biasa
                    return (
                        <li
                            key={asset.kode_aset}
                            className={cn(terpilih && "bg-primary/5")}
                        >
                            {isi}
                        </li>
                    );
                })}
            </ul>
        </Card>
    );
}
