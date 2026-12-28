import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import DatePicker from "@/components/DatePicker";

// Pesan salah dari server di bawah satu kolom
function Galat({ pesan }) {
    if (!pesan) return null;
    return <p className="text-xs text-red-600">{pesan}</p>;
}

function EditForm({ service, onDone, onCancel }) {
    const { data, setData, put, processing, errors } = useForm({
        tanggal: service.tanggal ?? "",
        keluhan: service.keluhan ?? "",
        teknisi: service.teknisi ?? "",
    });

    function handleSubmit(e) {
        e.preventDefault();

        put(`/staf/services/${service.id}`, {
            preserveScroll: true,
            onSuccess: onDone,
        });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
                <label className="text-sm font-medium">
                    Tanggal<span className="text-[#d70015]"> *</span>
                </label>
                <DatePicker
                    value={data.tanggal}
                    onChange={(value) => setData("tanggal", value)}
                />
                <Galat pesan={errors.tanggal} />
            </div>
            <div className="space-y-1">
                <label className="text-sm font-medium">
                    Keluhan / Tindakan<span className="text-[#d70015]"> *</span>
                </label>
                <Input
                    value={data.keluhan}
                    onChange={(e) => setData("keluhan", e.target.value)}
                    required
                />
                <Galat pesan={errors.keluhan} />
            </div>
            <div className="space-y-1">
                <label className="text-sm font-medium">
                    Teknisi / Vendor<span className="text-[#d70015]"> *</span>
                </label>
                <Input
                    value={data.teknisi}
                    onChange={(e) => setData("teknisi", e.target.value)}
                    required
                />
                <Galat pesan={errors.teknisi} />
            </div>

            <DialogFooter>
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

// service = riwayat servis yang diedit, null = dialog tertutup
export default function ServiceEditDialog({ service, onClose }) {
    return (
        <Dialog
            open={Boolean(service)}
            onOpenChange={(buka) => !buka && onClose()}
        >
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Edit Riwayat Servis</DialogTitle>
                    <DialogDescription>
                        Perbaiki data servis yang salah dicatat.
                    </DialogDescription>
                </DialogHeader>

                {service && (
                    <EditForm
                        service={service}
                        onDone={onClose}
                        onCancel={onClose}
                    />
                )}
            </DialogContent>
        </Dialog>
    );
}
