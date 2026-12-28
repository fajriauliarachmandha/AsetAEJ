import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ConditionBadge from "@/components/ConditionBadge";
import StatusBadge from "@/components/StatusBadge";
import { formatDate } from "@/lib/format";

export default function AssetInfo({ asset }) {
    const rows = [
        ["Kode Aset", asset.kode_aset],
        ["Kategori", asset.kategori],
        ["Lokasi Awal", asset.lokasi_awal || "-"],
        ["Lokasi Aktual", asset.ruangan || "-"],
        [
            "Tanggal Perolehan",
            asset.tanggal_perolehan ? formatDate(asset.tanggal_perolehan) : "-",
        ],
        ["Masa Manfaat", asset.masa_manfaat || "-"],
        ["Kondisi", <ConditionBadge key="k" kondisi={asset.kondisi} />],
        ["Status Label", asset.status_label],
        [
            "Status Data",
            <StatusBadge key="s" status={asset.status_kelengkapan} />,
        ],
        ["Catatan", asset.catatan || "-"],
    ];

    if (["INVENTARIS KANTOR", "KENDARAAN"].includes(asset.kategori)) {
        rows.push(["Pemegang", asset.pemegang || "-"]);
    }
    if (asset.kategori === "MESIN") {
        rows.push(
            ["PT Pemegang", asset.pt_pemegang || "-"],
            ["PIC", asset.pic || "-"],
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Informasi Barang</CardTitle>
            </CardHeader>
            <CardContent>
                <dl className="divide-y text-sm">
                    {rows.map(([label, value]) => (
                        <div
                            key={label}
                            className="flex justify-between gap-4 py-2"
                        >
                            <dt className="text-muted-foreground">{label}</dt>
                            <dd className="text-right font-medium">{value}</dd>
                        </div>
                    ))}
                </dl>
            </CardContent>
        </Card>
    );
}
