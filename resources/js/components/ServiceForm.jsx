import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import DatePicker from "@/components/DatePicker";

export default function ServiceForm({ onAdd }) {
    const [tanggal, setTanggal] = useState("");
    const [keluhan, setKeluhan] = useState("");
    const [teknisi, setTeknisi] = useState("");
    const [error, setError] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();

        if (!tanggal) {
            setError(true);
            return;
        }

        onAdd({ id: Date.now(), tanggal, keluhan, teknisi });

        setTanggal("");
        setKeluhan("");
        setTeknisi("");
        setError(false);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Catat Servis Baru</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="space-y-1">
                        <label className="text-sm font-medium">Tanggal</label>
                        <DatePicker
                            value={tanggal}
                            onChange={(value) => {
                                setTanggal(value);
                                setError(false);
                            }}
                        />
                        {error && (
                            <p className="text-xs text-red-600">
                                Tanggal servis wajib diisi.
                            </p>
                        )}
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium">
                            Keluhan / Tindakan
                        </label>
                        <Input
                            value={keluhan}
                            onChange={(e) => setKeluhan(e.target.value)}
                            placeholder="Contoh: Ganti lampu proyektor"
                            required
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-medium">
                            Teknisi / Vendor
                        </label>
                        <Input
                            value={teknisi}
                            onChange={(e) => setTeknisi(e.target.value)}
                            placeholder="Contoh: Vendor Epson"
                            required
                        />
                    </div>
                    <Button type="submit">Simpan Servis</Button>
                </form>
            </CardContent>
        </Card>
    );
}
