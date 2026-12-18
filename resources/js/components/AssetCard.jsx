import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateShort } from "@/lib/format";

export default function AssetCard({ asset }) {
    const rows = [
        ["Nomor Asset", asset.kode_aset],
        ["Nama", asset.nama_barang],
        ["Klasifikasi", asset.kategori],
        [
            "Tanggal Pembelian",
            asset.tanggal_perolehan
                ? formatDateShort(asset.tanggal_perolehan)
                : "-",
        ],
        ["Lokasi / User", asset.ruangan || asset.lokasi_awal || "-"],
    ];

    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className="text-xl">Detil Asset</CardTitle>
                </CardHeader>
                <CardContent>
                    <dl className="divide-y text-sm">
                        {rows.map(([label, value]) => (
                            <div
                                key={label}
                                className="flex justify-between gap-4 py-3"
                            >
                                <dt className="text-muted-foreground">
                                    {label}
                                </dt>
                                <dd className="text-right font-medium">
                                    {value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Foto Barang</CardTitle>
                </CardHeader>
                <CardContent>
                    {asset.foto ? (
                        <img
                            src={asset.foto}
                            alt={asset.nama_barang}
                            className="w-full rounded-md border"
                        />
                    ) : (
                        <p className="text-sm text-muted-foreground">
                            Belum ada foto.
                        </p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
