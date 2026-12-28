import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import SelectField from "@/components/SelectField";
import { eksporExcel } from "@/lib/exportExcel";
import { eksporPdf } from "@/lib/exportPdf";

const SEMUA = "Semua Lokasi";
const FORMAT_PDF = "Laporan PDF (untuk rapat)";
const FORMAT_EXCEL = "Data Excel (lengkap)";

function ExportBody({ assets, rooms, onExported, onCancel }) {
    const [format, setFormat] = useState(FORMAT_PDF);
    const [lingkup, setLingkup] = useState(SEMUA);
    const [error, setError] = useState("");

    const terpilih =
        lingkup === SEMUA
            ? assets
            : assets.filter((a) => a.ruangan === lingkup);

    const rusak = terpilih.filter(
        (a) => a.kondisi === "Rusak ringan" || a.kondisi === "Tidak berfungsi",
    ).length;
    const belumLengkap = terpilih.filter(
        (a) => a.status_kelengkapan === "Belum Dilengkapi",
    ).length;

    async function handleDownload() {
        setError("");

        try {
            if (format === FORMAT_PDF) {
                eksporPdf(terpilih, lingkup);
            } else {
                await eksporExcel(terpilih, lingkup);
            }

            onExported(terpilih.length);
        } catch (err) {
            setError("Laporan gagal dibuat. Coba lagi.");
        }
    }

    return (
        <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                    <label className="text-sm font-medium">Format</label>
                    <SelectField
                        options={[FORMAT_PDF, FORMAT_EXCEL]}
                        value={format}
                        onChange={setFormat}
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium">
                        Cakupan Lokasi
                    </label>
                    <SelectField
                        options={[SEMUA, ...rooms]}
                        value={lingkup}
                        onChange={setLingkup}
                    />
                </div>
            </div>

            <div className="space-y-1 rounded-md border bg-muted/50 p-3 text-sm">
                <p className="font-medium">
                    {format === FORMAT_PDF
                        ? "Isi laporan (.pdf): ringkasan, rekap per lokasi, daftar barang perlu penanganan, pemegang barang"
                        : "Isi file (.xlsx): sheet Ringkasan, Daftar Aset, dan Perlu Penanganan"}
                </p>
                <ul className="list-inside list-disc text-muted-foreground">
                    <li>{terpilih.length} barang</li>
                    <li>{rusak} barang rusak / tidak berfungsi</li>
                    <li>{belumLengkap} barang data belum dilengkapi</li>
                </ul>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <DialogFooter>
                <Button variant="outline" onClick={onCancel}>
                    Batal
                </Button>
                <Button
                    disabled={terpilih.length === 0}
                    onClick={handleDownload}
                >
                    <Download className="h-4 w-4" />
                    Unduh Laporan
                </Button>
            </DialogFooter>
        </div>
    );
}

export default function ExportDialog({
    open,
    onOpenChange,
    assets,
    rooms,
    onExported,
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Ekspor Laporan Inventaris</DialogTitle>
                    <DialogDescription>
                        Unduh rekap barang untuk bahan rapat dalam bentuk PDF
                        atau Excel.
                    </DialogDescription>
                </DialogHeader>

                <ExportBody
                    assets={assets}
                    rooms={rooms}
                    onExported={onExported}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}
