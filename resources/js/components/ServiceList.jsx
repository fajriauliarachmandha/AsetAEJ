import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDate } from "@/lib/format";

export default function ServiceList({ services }) {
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
                                className="rounded-md border p-3 text-sm"
                            >
                                <p className="font-medium">{service.keluhan}</p>
                                <p className="text-muted-foreground">
                                    {formatDate(service.tanggal)} ·{" "}
                                    {service.teknisi}
                                </p>
                            </li>
                        ))}
                    </ul>
                )}
            </CardContent>
        </Card>
    );
}
