import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import DatePicker from "@/components/DatePicker";
import SelectField from "@/components/SelectField";
import PhotoInput from "@/components/PhotoInput";

const conditions = [
    "Baik",
    "Rusak ringan",
    "Tidak berfungsi",
    "Belum diperiksa",
];
const labels = ["Ada", "Belum ada", "Belum diperiksa"];

function AssetForm({ asset, rooms, categories, onSave, onCancel }) {
    const [form, setForm] = useState({
        nama_barang: asset?.nama_barang ?? "",
        kategori: asset?.kategori ?? categories[0],
        ruangan: asset?.ruangan ?? "",
        tanggal_perolehan: asset?.tanggal_perolehan ?? "",
        kondisi: asset?.kondisi ?? "Belum diperiksa",
        status_label: asset?.status_label ?? "Belum diperiksa",
        catatan: asset?.catatan ?? "",
        foto: asset?.foto ?? "",
    });

    function setField(name, value) {
        setForm({ ...form, [name]: value });
    }

    function handleSubmit(e) {
        e.preventDefault();

        const lengkap =
            form.ruangan.trim() !== "" &&
            form.kondisi !== "Belum diperiksa" &&
            form.status_label !== "Belum diperiksa";

        onSave({
            ...form,
            status_kelengkapan: lengkap ? "Lengkap" : "Belum Dilengkapi",
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
                <label className="text-sm font-medium">Nama Barang</label>
                <Input
                    value={form.nama_barang}
                    onChange={(e) => setField("nama_barang", e.target.value)}
                    required
                />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                    <label className="text-sm font-medium">Kategori</label>
                    <SelectField
                        options={categories}
                        value={form.kategori}
                        onChange={(v) => setField("kategori", v)}
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium">
                        Tanggal Perolehan
                    </label>
                    <DatePicker
                        value={form.tanggal_perolehan}
                        onChange={(v) => setField("tanggal_perolehan", v)}
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium">
                        Kondisi Aktual
                    </label>
                    <SelectField
                        options={conditions}
                        value={form.kondisi}
                        onChange={(v) => setField("kondisi", v)}
                    />
                </div>
                <div className="space-y-1">
                    <label className="text-sm font-medium">
                        Status Label Fisik
                    </label>
                    <SelectField
                        options={labels}
                        value={form.status_label}
                        onChange={(v) => setField("status_label", v)}
                    />
                </div>
            </div>

            <div className="space-y-1">
                <label className="text-sm font-medium">Lokasi Aktual</label>
                <Input
                    list="daftar-lokasi"
                    value={form.ruangan}
                    onChange={(e) => setField("ruangan", e.target.value)}
                    placeholder="Ketik atau pilih lokasi"
                />
                <datalist id="daftar-lokasi">
                    {rooms.map((room) => (
                        <option key={room} value={room} />
                    ))}
                </datalist>
            </div>

            <div className="space-y-1">
                <label className="text-sm font-medium">Foto Barang</label>
                <PhotoInput
                    value={form.foto}
                    onChange={(v) => setField("foto", v)}
                />
            </div>

            <div className="space-y-1">
                <label className="text-sm font-medium">Catatan</label>
                <Textarea
                    value={form.catatan}
                    onChange={(e) => setField("catatan", e.target.value)}
                />
            </div>

            <p className="text-xs text-muted-foreground">
                Data dianggap lengkap jika Lokasi Aktual terisi, serta Kondisi
                dan Status Label sudah diperiksa.
            </p>

            <DialogFooter>
                <Button type="button" variant="outline" onClick={onCancel}>
                    Batal
                </Button>
                <Button type="submit">Simpan</Button>
            </DialogFooter>
        </form>
    );
}

export default function FormDialog({
    open,
    onOpenChange,
    asset,
    rooms,
    categories,
    onSave,
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {asset ? "Edit / Lengkapi Data" : "Tambah Barang"}
                    </DialogTitle>
                    <DialogDescription>
                        {asset ? asset.kode_aset : "Kode aset dibuat otomatis."}
                    </DialogDescription>
                </DialogHeader>

                <AssetForm
                    asset={asset}
                    rooms={rooms}
                    categories={categories}
                    onSave={onSave}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}
