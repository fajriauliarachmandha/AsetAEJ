import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/format";

const KOLOM = ["No", "Tanggal", "Kegiatan", "Petugas", "Paraf"];

export default function ServiceList({ services, onEdit, onDelete }) {
    // id yang sudah ada saat halaman dibuka, supaya hanya baris baru yang bergerak
    const [idAwal] = useState(() => new Set(services.map((s) => s.id)));
    const adaAksi = Boolean(onEdit || onDelete);
    // seperti di formulir kertas: yang paling lama di atas
    const daftar = [...services].reverse();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Riwayat Servis ({services.length})</CardTitle>
            </CardHeader>
            <CardContent>
                {daftar.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        Belum ada riwayat servis.
                    </p>
                ) : (
                    // di HP tabel bisa digeser ke samping
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                            <thead>
                                <tr>
                                    {KOLOM.map((k) => (
                                        <th
                                            key={k}
                                            className="border px-3 py-2 font-medium"
                                        >
                                            {k}
                                        </th>
                                    ))}
                                    {adaAksi && (
                                        <th className="border px-3 py-2 font-medium">
                                            Aksi
                                        </th>
                                    )}
                                </tr>
                            </thead>
                            <tbody>
                                {daftar.map((service, i) => (
                                    <tr
                                        key={service.id}
                                        className={
                                            idAwal.has(service.id)
                                                ? ""
                                                : "animate-in fade-in-0 duration-300 motion-reduce:animate-none"
                                        }
                                    >
                                        <td className="border px-3 py-2">
                                            {i + 1}
                                        </td>
                                        <td className="whitespace-nowrap border px-3 py-2">
                                            {formatDate(service.tanggal)}
                                        </td>
                                        <td className="border px-3 py-2">
                                            {service.keluhan}
                                        </td>
                                        <td className="border px-3 py-2">
                                            {service.teknisi}
                                        </td>
                                        {/* paraf belum disimpan di aplikasi */}
                                        <td className="w-16 border px-3 py-2" />
                                        {adaAksi && (
                                            <td className="whitespace-nowrap border px-1">
                                                {onEdit && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        aria-label="Edit servis"
                                                        onClick={() =>
                                                            onEdit(service)
                                                        }
                                                    >
                                                        <Pencil className="size-4" />
                                                    </Button>
                                                )}
                                                {onDelete && (
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        aria-label="Hapus servis"
                                                        onClick={() =>
                                                            onDelete(service)
                                                        }
                                                    >
                                                        <Trash2 className="size-4 text-[#d70015]" />
                                                    </Button>
                                                )}
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
