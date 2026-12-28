import { useState } from "react";
import AppLayout from "@/Layouts/AppLayout";
import PageHeader from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/format";

const KOLOM = [
    "Tanggal",
    "Kode Aset",
    "Nama Barang",
    "Keluhan / Tindakan",
    "Teknisi / Vendor",
];

export default function Index({ histories }) {
    const [cari, setCari] = useState("");

    // cari di kode, nama barang, keluhan, dan teknisi
    const hasil = histories.filter((h) =>
        `${h.kode_aset} ${h.nama_barang} ${h.keluhan} ${h.teknisi}`
            .toLowerCase()
            .includes(cari.toLowerCase()),
    );

    return (
        <AppLayout>
            <PageHeader
                title="Riwayat Servis"
                description="Semua catatan servis barang"
            />

            <Input
                placeholder="Cari barang atau teknisi..."
                value={cari}
                onChange={(e) => setCari(e.target.value)}
                className="mb-4 sm:max-w-xs"
            />

            {/* di HP tabel digeser ke samping */}
            <Card className="overflow-x-auto py-0">
                <table className="w-full min-w-[640px] text-left text-sm">
                    <thead>
                        <tr className="border-b text-muted-foreground">
                            {KOLOM.map((k) => (
                                <th key={k} className="px-4 py-3 font-medium">
                                    {k}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {hasil.map((h) => (
                            <tr key={h.id}>
                                <td className="whitespace-nowrap px-4 py-3">
                                    {formatDate(h.tanggal)}
                                </td>
                                <td className="px-4 py-3">{h.kode_aset}</td>
                                <td className="px-4 py-3">{h.nama_barang}</td>
                                <td className="px-4 py-3">{h.keluhan}</td>
                                <td className="px-4 py-3">{h.teknisi}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {hasil.length === 0 && (
                    <p className="py-8 text-center text-sm text-muted-foreground">
                        Belum ada riwayat.
                    </p>
                )}
            </Card>
        </AppLayout>
    );
}
