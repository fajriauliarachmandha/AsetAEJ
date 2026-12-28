import { useEffect, useState } from "react";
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
import Sticker from "@/components/Sticker";
import { buatPdfStiker, PER_LEMBAR } from "@/lib/stikerPdf";
import { toast } from "@/lib/toast";

const SKALA_PREVIEW = 0.45; // preview di layar = 45% dari ukuran asli

// "1" sampai "12", untuk pilihan label awal
const nomorLabel = Array.from({ length: PER_LEMBAR }, (_, i) => String(i + 1));

// Membagi stiker ke lembar-lembar label.
// Hasilnya daftar lembar, tiap lembar berisi 12 slot (barang atau null kalau kosong).
// "mulai" = nomor label pertama yang dipakai di lembar pertama.
function bagiKeLembar(assets, mulai) {
    if (assets.length === 0) return [];

    const slots = [...Array(mulai - 1).fill(null), ...assets];
    const hasil = [];

    for (let i = 0; i < slots.length; i += PER_LEMBAR) {
        const lembar = slots.slice(i, i + PER_LEMBAR);

        while (lembar.length < PER_LEMBAR) {
            lembar.push(null);
        }

        hasil.push(lembar);
    }

    return hasil;
}

// Pratinjau satu lembar: 12 label, urut kiri ke kanan lalu turun ke baris berikutnya
function Lembar({ slots }) {
    return (
        <div className="lembar lembar-preview">
            {slots.map((asset, i) => (
                <div key={i} className="slot-label slot-preview">
                    {asset && <Sticker asset={asset} />}
                </div>
            ))}
        </div>
    );
}

export default function StickerDialog({ open, onOpenChange, assets }) {
    const [mulai, setMulai] = useState(1);
    const [membuat, setMembuat] = useState(false);
    const [progres, setProgres] = useState("");

    // setiap dialog dibuka, mulai lagi dari label pertama
    useEffect(() => {
        if (open) setMulai(1);
    }, [open]);

    const daftarLembar = bagiKeLembar(assets, mulai);

    async function unduhPdf() {
        setMembuat(true);

        try {
            const pdf = await buatPdfStiker(assets, mulai, (selesai, total) =>
                setProgres(`${selesai}/${total}`),
            );

            const tanggal = new Date().toISOString().slice(0, 10);
            pdf.save(`stiker-qr-${tanggal}.pdf`);

            toast.success(
                "PDF stiker siap",
                `${assets.length} stiker dalam ${daftarLembar.length} lembar. Buka di Adobe Reader, lalu cetak dengan Actual size.`,
            );
        } catch (err) {
            toast.error("PDF gagal dibuat", err.message);
        } finally {
            setMembuat(false);
            setProgres("");
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Cetak Stiker QR</DialogTitle>
                    <DialogDescription>
                        {assets.length} stiker · {daftarLembar.length} lembar
                        label ({PER_LEMBAR} label per lembar)
                    </DialogDescription>
                </DialogHeader>

                <div className="space-y-1">
                    <label className="text-sm font-medium">
                        Mulai dari label ke-
                    </label>
                    <SelectField
                        options={nomorLabel}
                        value={String(mulai)}
                        onChange={(v) => setMulai(Number(v))}
                    />
                    <p className="text-xs text-muted-foreground">
                        Pilih nomor lain jika lembar label sudah terpakai
                        sebagian. Urutan label: kiri ke kanan, lalu turun ke
                        baris berikutnya.
                    </p>
                </div>

                <div className="space-y-4 overflow-x-auto rounded-md bg-muted p-4">
                    {daftarLembar.map((slots, i) => (
                        <div key={i} className="space-y-1">
                            <p className="text-xs text-muted-foreground">
                                Lembar {i + 1} dari {daftarLembar.length}
                            </p>
                            {/* pembungkus berukuran 45% dari lembar asli, isinya diperkecil */}
                            <div
                                style={{
                                    width: `${(20 * SKALA_PREVIEW).toFixed(2)}cm`,
                                    height: `${(13.8 * SKALA_PREVIEW).toFixed(2)}cm`,
                                }}
                            >
                                <div
                                    style={{
                                        transform: `scale(${SKALA_PREVIEW})`,
                                        transformOrigin: "top left",
                                    }}
                                >
                                    <Lembar slots={slots} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="rounded-md border bg-card p-3 text-xs text-muted-foreground">
                    <p className="mb-1 font-medium text-foreground">
                        Cara mencetak
                    </p>
                    <ol className="list-decimal space-y-0.5 pl-4">
                        <li>Klik Unduh PDF, lalu buka file di Adobe Reader.</li>
                        <li>
                            Cetak dengan <b>Actual size</b> dan centang{" "}
                            <b>Choose paper source by PDF page size</b>.
                        </li>
                        <li>
                            Ukuran kertas di Printer Properties: 200 × 138 mm.
                        </li>
                    </ol>
                </div>

                <DialogFooter>
                    <Button
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={membuat}
                    >
                        Tutup
                    </Button>
                    <Button
                        disabled={assets.length === 0 || membuat}
                        onClick={unduhPdf}
                    >
                        <Download className="h-4 w-4" />
                        {membuat
                            ? `Membuat PDF ${progres}...`
                            : "Unduh PDF"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}