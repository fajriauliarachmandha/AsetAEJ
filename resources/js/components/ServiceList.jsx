import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/format";
import { useState } from "react";

export default function ServiceList({ services, onEdit, onDelete }) {
    // id yang sudah ada saat halaman dibuka
    const [idAwal] = useState(() => new Set(services.map((s) => s.id)));

    return (
        <Card>
            <CardHeader>
                <CardTitle>Riwayat Servis ({services.length})</CardTitle>
            </CardHeader>
            <CardContent>
                {services.length === 0 ? (
                    <p className="text-sm text-muted-foreground">
                        Belum ada riwayat servis.
                    </p>
                ) : (
                    <ul className="space-y-3">
                        {services.map((service) => (
                            <li
                                key={service.id}
                                className={`flex items-start justify-between gap-3 rounded-md border p-3 text-sm ${
                                    idAwal.has(service.id)
                                        ? ""
                                        : "animate-in fade-in-0 slide-in-from-top-2 duration-300 motion-reduce:animate-none"
                                }`}
                            >
                                <div className="min-w-0">
                                    <p className="font-medium">
                                        {service.keluhan}
                                    </p>
                                    <p className="text-muted-foreground">
                                        {formatDate(service.tanggal)} ·{" "}
                                        {service.teknisi}
                                    </p>
                                </div>

                                {(onEdit || onDelete) && (
                                    <div className="flex shrink-0">
                                        {onEdit && (
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                aria-label="Edit servis"
                                                onClick={() => onEdit(service)}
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
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}
