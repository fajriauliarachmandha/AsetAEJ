import { Link } from "@inertiajs/react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import ConditionBadge from "@/components/ConditionBadge";
import StatusBadge from "@/components/StatusBadge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronRight, Trash2 } from "lucide-react";
import AssetList from "@/components/AssetList";

export default function AssetTable({
    assets,
    basePath,
    onEdit,
    onDelete,
    selectedIds = [],
    onToggle,
    onToggleAll,
}) {
    const selectable = Boolean(onToggle);
    const allSelected =
        assets.length > 0 &&
        assets.every((a) => selectedIds.includes(a.kode_aset));
    return (
        <>
            <div className="hidden rounded-lg border bg-background md:block">
                <Table>
                    <TableHeader>
                        <TableRow>
                            {selectable && (
                                <TableHead className="w-10">
                                    <Checkbox
                                        checked={allSelected}
                                        onCheckedChange={onToggleAll}
                                    />
                                </TableHead>
                            )}
                            <TableHead>Kode</TableHead>
                            <TableHead>Nama Barang</TableHead>
                            <TableHead>Lokasi</TableHead>
                            <TableHead>Status Data</TableHead>
                            <TableHead>Kondisi</TableHead>
                            <TableHead>Servis</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>

                    <TableBody>
                        {assets.length === 0 && (
                            <TableRow>
                                <TableCell
                                    colSpan={7}
                                    className="h-24 text-center text-muted-foreground"
                                >
                                    Tidak ada barang yang cocok.
                                </TableCell>
                            </TableRow>
                        )}

                        {assets.map((asset) => (
                            <TableRow key={asset.kode_aset}>
                                {selectable && (
                                    <TableCell>
                                        <Checkbox
                                            checked={selectedIds.includes(
                                                asset.kode_aset,
                                            )}
                                            onCheckedChange={() =>
                                                onToggle(asset.kode_aset)
                                            }
                                        />
                                    </TableCell>
                                )}
                                <TableCell className="font-mono text-xs">
                                    {asset.kode_aset}
                                </TableCell>
                                <TableCell className="font-medium">
                                    {asset.nama_barang}
                                </TableCell>
                                <TableCell>{asset.ruangan || "-"}</TableCell>
                                <TableCell>
                                    <StatusBadge
                                        status={asset.status_kelengkapan}
                                    />
                                </TableCell>
                                <TableCell>
                                    <ConditionBadge kondisi={asset.kondisi} />
                                </TableCell>
                                <TableCell>
                                    {asset.riwayat_servis.length}x
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex items-center justify-end gap-1">
                                        {onEdit && (
                                            <Button
                                                size="sm"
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
                                                    ? "Lengkapi"
                                                    : "Edit"}
                                            </Button>
                                        )}
                                        <Link
                                            href={`${basePath}/${asset.kode_aset}`}
                                            className={buttonVariants({
                                                variant: "ghost",
                                                size: "sm",
                                                className:
                                                    "text-primary active:scale-[0.97]",
                                            })}
                                        >
                                            Detail
                                            <ChevronRight className="size-4" />
                                        </Link>
                                        {onDelete && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                aria-label={`Hapus ${asset.nama_barang}`}
                                                className="text-[#d70015] hover:bg-[#ff3b30]/10 hover:text-[#d70015]"
                                                onClick={() => onDelete(asset)}
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        )}
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
            <AssetList
                assets={assets}
                basePath={basePath}
                onEdit={onEdit}
                onDelete={onDelete}
                selectedIds={selectedIds}
                onToggle={onToggle}
                onToggleAll={onToggleAll}
            />
        </>
    );
}
