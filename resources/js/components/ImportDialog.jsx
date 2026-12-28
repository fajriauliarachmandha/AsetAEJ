import { useState } from "react";
import { Download } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { bacaFileFinance } from "@/lib/importFinance";

const statusStyle = {
    baru: "bg-green-100 text-green-700",
    "sudah ada": "bg-gray-100 text-gray-700",
    "tidak valid": "bg-red-100 text-red-700",
};

const statusLabel = {
    baru: "Baru",
    "sudah ada": "Sudah ada",
    "tidak valid": "Tidak valid",
};

function ImportBody({
    existingCodes,
    onImport,
    onCancel,
    processing,
    serverError,
}) {
    const [rows, setRows] = useState([]);
    const [error, setError] = useState("");

    const baru = rows.filter((r) => r.status === "baru");
    const sudahAda = rows.filter((r) => r.status === "sudah ada");
    const tidakValid = rows.filter((r) => r.status === "tidak valid");

    async function handleFile(e) {
        const file = e.target.files[0];
        if (!file) return;

        setError("");
        setRows([]);

        try {
            const hasil = await bacaFileFinance(file, existingCodes);

            if (hasil.length === 0) {
                setError("Tidak ada baris data di file ini.");
            }
            setRows(hasil);
        } catch (err) {
            setError(
                err.message ||
                    "File tidak bisa dibaca. Pastikan formatnya .xlsx.",
            );
        }
    }

    return (
        <div className="min-w-0 space-y-4">
            <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] text-muted-foreground">
                    Gunakan file sesuai format template.
                </p>
                <a
                    href="/templates/Template-Import-Finance.xlsx"
                    download
                    className={buttonVariants({
                        variant: "ghost",
                        size: "sm",
                        className: "text-primary",
                    })}
                >
                    <Download className="size-4" />
                    Unduh template
                </a>
            </div>
            <Input type="file" accept=".xlsx" onChange={handleFile} />

            {error && <p className="text-sm text-red-600">{error}</p>}
            {serverError && (
                <p className="text-sm text-red-600">{serverError}</p>
            )}

            {rows.length > 0 && (
                <>
                    <p className="text-sm">
                        <b>{baru.length}</b> barang baru · {sudahAda.length}{" "}
                        sudah ada (dilewati) · {tidakValid.length} tidak valid
                        (dilewati)
                    </p>

                    <div className="max-h-64 overflow-auto rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Kode</TableHead>
                                    <TableHead>Nama Barang</TableHead>
                                    <TableHead>Kategori</TableHead>
                                    <TableHead>Lokasi Awal</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {rows.map((row, i) => (
                                    <TableRow key={i}>
                                        <TableCell className="font-mono text-xs">
                                            {row.asset.kode_aset || "-"}
                                        </TableCell>
                                        <TableCell>
                                            {row.asset.nama_barang || "-"}
                                        </TableCell>
                                        <TableCell>
                                            {row.asset.kategori || "-"}
                                        </TableCell>
                                        <TableCell>
                                            {row.asset.lokasi_awal || "-"}
                                        </TableCell>
                                        <TableCell>
                                            <Badge
                                                className={
                                                    statusStyle[row.status]
                                                }
                                            >
                                                {statusLabel[row.status]}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </>
            )}

            <DialogFooter>
                <Button variant="outline" onClick={onCancel}>
                    Batal
                </Button>
                <Button
                    disabled={baru.length === 0 || processing}
                    onClick={() => onImport(baru.map((r) => r.asset))}
                >
                    {processing
                        ? "Mengimpor..."
                        : `Impor ${baru.length} Barang`}
                </Button>
            </DialogFooter>
        </div>
    );
}

export default function ImportDialog({
    open,
    onOpenChange,
    existingCodes,
    onImport,
    processing = false,
    serverError = "",
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Import dari Finance</DialogTitle>
                    <DialogDescription>
                        Pilih file Excel (.xlsx) berisi barang baru dari
                        Finance. Barang yang diimpor berstatus Belum Dilengkapi.
                    </DialogDescription>
                </DialogHeader>

                <ImportBody
                    existingCodes={existingCodes}
                    onImport={onImport}
                    onCancel={() => onOpenChange(false)}
                    processing={processing}
                    serverError={serverError}
                />
            </DialogContent>
        </Dialog>
    );
}
