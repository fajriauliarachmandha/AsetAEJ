import { Link } from "@inertiajs/react";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import PageHeader from "@/components/PageHeader";
import AssetInfo from "@/components/AssetInfo";
import ServiceForm from "@/components/ServiceForm";
import ServiceList from "@/components/ServiceList";
import QrCode from "@/components/QrCode";
import ServiceEditDialog from "@/components/ServiceEditDialog";
import ServiceDeleteDialog from "@/components/ServiceDeleteDialog";
import { formatDate } from "@/lib/format";

export default function AssetDetail({
    asset,
    backHref,
    bisaCatatServis = false,
    bisaHapusServis = false,
}) {
    const [editing, setEditing] = useState(null);
    const [deleting, setDeleting] = useState(null);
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
                    {["INVENTARIS KANTOR", "KENDARAAN", "MESIN"].includes(
                        asset.kategori,
                    ) && (
                        <Card>
                            <CardHeader>
                                <CardTitle>
                                    {asset.kategori === "MESIN"
                                        ? "Riwayat Mesin Keluar PT"
                                        : "Riwayat Pemegang"}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 text-sm">
                                {asset.histories.length === 0 && (
                                    <p className="text-muted-foreground">
                                        Belum ada riwayat.
                                    </p>
                                )}
                                {asset.histories.length > 0 && (
                                    <ul className="ml-1 space-y-4 border-l pl-4">
                                        {asset.histories.map((h) => (
                                            <li key={h.id}>
                                                <p className="font-medium">
                                                    {h.ke || "(Dikosongkan)"}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {formatDate(h.tanggal)}
                                                    {h.dari &&
                                                        ` · sebelumnya ${h.dari}`}
                                                    {h.pic &&
                                                        ` (PIC: ${h.pic})`}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </CardContent>
                        </Card>
                    )}
                    {bisaCatatServis && <ServiceForm assetId={asset.id} />}
                    <ServiceList
                        services={asset.riwayat_servis}
                        onEdit={bisaCatatServis ? setEditing : undefined}
                        onDelete={bisaHapusServis ? setDeleting : undefined}
                    />
                </div>

                <div className="contents lg:block">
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
                    <Card
                        className={`order-first lg:order-none lg:mt-4 ${asset.foto ? "" : "hidden lg:flex"}`}
                    >
                        <CardHeader>
                            <CardTitle>Foto Barang</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {asset.foto ? (
                                <img
                                    src={asset.foto}
                                    alt={asset.nama_barang}
                                    className="max-h-64 w-full rounded-md border object-cover lg:max-h-none"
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

            {bisaCatatServis && (
                <ServiceEditDialog
                    service={editing}
                    onClose={() => setEditing(null)}
                />
            )}
            {bisaHapusServis && (
                <ServiceDeleteDialog
                    service={deleting}
                    onClose={() => setDeleting(null)}
                />
            )}
        </>
    );
}
