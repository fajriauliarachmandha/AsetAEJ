import { useForm } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DatePicker from "@/components/DatePicker";

// Pesan salah dari server di bawah satu kolom
function Galat({ pesan }) {
    if (!pesan) return null;
    return <p className="text-xs text-red-600">{pesan}</p>;
}

export default function ServiceForm({ assetId }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        tanggal: "",
        keluhan: "",
        teknisi: "",
    });

    function handleSubmit(e) {
        e.preventDefault();

        post(`/staf/assets/${assetId}/services`, {
            preserveScroll: true,
            onSuccess: () => reset(), // kosongkan form setelah tersimpan
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Catat Servis Baru</CardTitle>
            </CardHeader>
            <CardContent>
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
                            Keluhan / Tindakan
                            <span className="text-[#d70015]"> *</span>
                        </label>
                        <Input
                            value={data.keluhan}
                            onChange={(e) => setData("keluhan", e.target.value)}
                            placeholder="Contoh: Ganti lampu proyektor"
                            required
                        />
                        <Galat pesan={errors.keluhan} />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium">
                            Teknisi / Vendor
                            <span className="text-[#d70015]"> *</span>
                        </label>
                        <Input
                            value={data.teknisi}
                            onChange={(e) => setData("teknisi", e.target.value)}
                            placeholder="Contoh: Vendor Epson"
                            required
                        />
                        <Galat pesan={errors.teknisi} />
                    </div>
                    <Button type="submit" disabled={processing}>
                        {processing ? "Menyimpan..." : "Simpan Servis"}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
