import { useState } from "react";
import { Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageHeader from "@/components/PageHeader";
import AssetInfo from "@/components/AssetInfo";
import ServiceForm from "@/components/ServiceForm";
import ServiceList from "@/components/ServiceList";
import QrCode from "@/components/QrCode";

export default function AssetDetail({ asset, backHref }) {
    const [services, setServices] = useState(asset.riwayat_servis);

    function addService(service) {
        setServices([service, ...services]);
    }

    return (
        <>
            <Link
                href={backHref}
                className={buttonVariants({
                    variant: "ghost",
                    size: "sm",
                    className: "mb-4",
                })}
            >
                <ArrowLeft className="h-4 w-4" />
                Kembali
            </Link>

            <PageHeader
                title={asset.nama_barang}
                description={asset.kode_aset}
            />

            <div className="grid gap-4 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                    <AssetInfo asset={asset} />
                    <ServiceForm onAdd={addService} />
                    <ServiceList services={services} />
                </div>

                <div>
                    <Card>
                        <CardHeader>
                            <CardTitle>QR Code</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-center">
                            <QrCode kode={asset.kode_aset} />
                            <p className="font-mono text-xs">
                                {asset.kode_aset}
                            </p>
                            <a
                                href={`/scan/${asset.kode_aset}`}
                                target="_blank"
                                className="text-sm text-primary underline"
                            >
                                Buka halaman scan
                            </a>
                        </CardContent>
                    </Card>
                    <Card className="mt-4">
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
            </div>
        </>
    );
}
