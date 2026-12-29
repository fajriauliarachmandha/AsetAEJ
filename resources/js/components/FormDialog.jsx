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

// animasi halus untuk kolom yang muncul saat kategori diganti
const MUNCUL =
    "animate-in fade-in-0 slide-in-from-top-1 duration-200 motion-reduce:animate-none";

// Pesan salah dari server di bawah satu kolom
function Galat({ pesan }) {
    if (!pesan) return null;
    return <p className="text-xs text-[#d70015]">{pesan}</p>;
}

function Label({ children, wajib }) {
    return (
        <label className="text-sm font-medium">
            {children}
            {wajib && <span className="text-[#d70015]"> *</span>}
        </label>
    );
}

function AssetForm({
    asset,
    rooms,
    categories,
    errors,
    processing,
    onSave,
    onCancel,
}) {
    const [form, setForm] = useState({
        nama_barang: asset?.nama_barang ?? "",
        kategori: asset?.kategori ?? categories[0],
        ruangan: asset?.ruangan ?? "",
        tanggal_perolehan: asset?.tanggal_perolehan ?? "",
        kondisi: asset?.kondisi ?? "Belum diperiksa",
        status_label: asset?.status_label ?? "Belum diperiksa",
        catatan: asset?.catatan ?? "",
        foto: asset?.foto ?? "",
        pemegang: asset?.pemegang ?? "",
        pt_pemegang: asset?.pt_pemegang ?? "",
        pic: asset?.pic ?? "",
        interval_servis: asset?.interval_servis ?? "",
        no_polisi: asset?.no_polisi ?? "",
        jatuh_tempo_pajak: asset?.jatuh_tempo_pajak ?? "",
        masa_stnk: asset?.masa_stnk ?? "",
    });

    function setField(name, value) {
        setForm({ ...form, [name]: value });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSave(form);
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
                <Label wajib>Nama Barang</Label>
                <Input
                    value={form.nama_barang}
                    onChange={(e) => setField("nama_barang", e.target.value)}
                    required
                />
                <Galat pesan={errors.nama_barang} />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                    <Label wajib>Kategori</Label>
                    <SelectField
                        options={categories}
                        value={form.kategori}
                        onChange={(v) => setField("kategori", v)}
                    />
                    <Galat pesan={errors.kategori} />
                </div>
                <div className="space-y-1">
                    <Label wajib>Tanggal Perolehan</Label>
                    <DatePicker
                        value={form.tanggal_perolehan}
                        onChange={(v) => setField("tanggal_perolehan", v)}
                    />
                    <Galat pesan={errors.tanggal_perolehan} />
                </div>
                {form.kategori === "KENDARAAN" && (
                    <div className={`space-y-3 ${MUNCUL}`}>
                        {[
                            ["no_polisi", "Nomor Polisi", "text"],
                            [
                                "jatuh_tempo_pajak",
                                "Jatuh Tempo Pajak Tahunan",
                                "date",
                            ],
                            ["masa_stnk", "STNK Berlaku Sampai", "date"],
                        ].map(([nama, label, tipe]) => (
                            <div key={nama} className="space-y-1">
                                <Label>{label}</Label>
                                <Input
                                    type={tipe}
                                    value={form[nama]}
                                    onChange={(e) =>
                                        setField(nama, e.target.value)
                                    }
                                />
                                <Galat pesan={errors[nama]} />
                            </div>
                        ))}
                    </div>
                )}
                <div className="space-y-1">
                    <Label wajib>Kondisi Aktual</Label>
                    <SelectField
                        options={conditions}
                        value={form.kondisi}
                        onChange={(v) => setField("kondisi", v)}
                    />
                    <Galat pesan={errors.kondisi} />
                </div>
                <div className="space-y-1">
                    <Label wajib>Status Label Fisik</Label>
                    <SelectField
                        options={labels}
                        value={form.status_label}
                        onChange={(v) => setField("status_label", v)}
                    />
                    <Galat pesan={errors.status_label} />
                </div>
            </div>

            {["INVENTARIS KANTOR", "KENDARAAN"].includes(form.kategori) && (
                <div className={`space-y-1 ${MUNCUL}`}>
                    <Label>Nama Pemegang</Label>
                    <Input
                        value={form.pemegang}
                        onChange={(e) => setField("pemegang", e.target.value)}
                    />
                    <Galat pesan={errors.pemegang} />
                </div>
            )}

            {form.kategori === "MESIN" && (
                <div className={`grid gap-3 sm:grid-cols-2 ${MUNCUL}`}>
                    <div className="space-y-1">
                        <Label>PT Pemegang</Label>
                        <Input
                            value={form.pt_pemegang}
                            onChange={(e) =>
                                setField("pt_pemegang", e.target.value)
                            }
                        />
                        <Galat pesan={errors.pt_pemegang} />
                    </div>
                    <div className="space-y-1">
                        <Label>PIC</Label>
                        <Input
                            value={form.pic}
                            onChange={(e) => setField("pic", e.target.value)}
                        />
                        <Galat pesan={errors.pic} />
                    </div>
                </div>
            )}

            <div className="space-y-1">
                <Label wajib>Lokasi Aktual</Label>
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
                <Galat pesan={errors.ruangan} />
            </div>

            <div className="space-y-1">
                <Label>Servis tiap (bulan)</Label>
                <Input
                    type="number"
                    min="1"
                    max="60"
                    value={form.interval_servis}
                    onChange={(e) =>
                        setField("interval_servis", e.target.value)
                    }
                    placeholder="Kosongkan jika tidak perlu servis rutin"
                />
                <Galat pesan={errors.interval_servis} />
            </div>

            <div className="space-y-1">
                <Label wajib>Foto Barang</Label>
                <PhotoInput
                    value={form.foto}
                    onChange={(v) => setField("foto", v)}
                />
                <Galat pesan={errors.foto} />
            </div>

            <div className="space-y-1">
                <Label wajib>Catatan</Label>
                <Textarea
                    value={form.catatan}
                    onChange={(e) => setField("catatan", e.target.value)}
                />
                <Galat pesan={errors.catatan} />
            </div>

            <p className="text-xs text-muted-foreground">
                Data dianggap lengkap jika Lokasi Aktual terisi, serta Kondisi
                dan Status Label sudah diperiksa.
            </p>

            <DialogFooter className="sticky -bottom-4 flex-row bg-popover pb-[max(1rem,env(safe-area-inset-bottom))] [&>button]:flex-1 sm:[&>button]:flex-none">
                <Button type="button" variant="outline" onClick={onCancel}>
                    Batal
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing ? "Menyimpan..." : "Simpan"}
                </Button>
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
    errors = {},
    processing = false,
}) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg max-sm:top-auto max-sm:bottom-0 max-sm:left-0 max-sm:max-w-full max-sm:translate-x-0 max-sm:translate-y-0 max-sm:rounded-b-none max-sm:rounded-t-[28px] max-sm:duration-300 max-sm:data-open:zoom-in-100 max-sm:data-closed:zoom-out-100 max-sm:data-open:slide-in-from-bottom max-sm:data-closed:slide-out-to-bottom">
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
                    errors={errors}
                    processing={processing}
                    onSave={onSave}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}
