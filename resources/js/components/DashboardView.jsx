import { Link, usePage } from "@inertiajs/react";
import { ClipboardList, CircleCheck, Wrench } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import RoomCard from "@/components/RoomCard";
import CategoryList from "@/components/CategoryList";
import { Card, CardContent } from "@/components/ui/card";

// Isi dashboard yang dipakai bersama oleh Admin dan Staf
export default function DashboardView({
    stats,
    kategori,
    rooms,
    jumlahLokasiMasalah,
}) {
    const role = usePage().props.auth.user.role;
    const inventarisHref = role === "admin" ? "/admin/assets" : "/staf/assets";

    // kelengkapan data: barang yang sudah Lengkap dibanding semua barang
    const lengkap = stats.total - stats.belum_dilengkapi;
    const persenLengkap = stats.total
        ? Math.round((lengkap / stats.total) * 100)
        : 100;

    return (
        <>
            <PageHeader
                title="Dashboard"
                description="Ringkasan inventaris barang General Affair"
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <StatCard
                    title="Belum Dilengkapi"
                    value={stats.belum_dilengkapi}
                    description="Data perlu dilengkapi staf"
                    icon={ClipboardList}
                    tone="bg-[#ff9500]"
                />
                <StatCard
                    title="Rusak / Tidak Berfungsi"
                    value={stats.rusak}
                    description="Butuh penanganan"
                    icon={Wrench}
                    tone="bg-[#ff3b30]"
                />
                <StatCard
                    title="Kondisi Baik"
                    value={stats.kondisi_baik}
                    description="Siap dipakai"
                    icon={CircleCheck}
                    tone="bg-[#34c759]"
                />
            </div>

            <Card className="mt-4">
                <CardContent className="space-y-3">
                    <div className="flex items-end justify-between gap-3">
                        <div>
                            <p className="text-[15px] font-medium">
                                Kelengkapan Data
                            </p>
                            <p className="text-[13px] text-muted-foreground">
                                {lengkap} dari {stats.total} barang sudah
                                lengkap
                            </p>
                        </div>
                        <p className="text-[1.75rem] font-semibold leading-none tabular-nums">
                            {persenLengkap}%
                        </p>
                    </div>
                    <div className="h-2 rounded-full bg-muted">
                        <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${persenLengkap}%` }}
                        />
                    </div>
                </CardContent>
            </Card>

            <h2 className="mb-3 mt-8 text-[1.375rem] font-semibold tracking-[-0.012em]">
                Per Kategori
            </h2>
            <CategoryList kategori={kategori} />

            <h2 className="mb-3 mt-8 text-[1.375rem] font-semibold tracking-[-0.012em]">
                Lokasi Perlu Perhatian
            </h2>
            <RoomCard rooms={rooms} kosong="Semua lokasi dalam keadaan baik." />

            <p className="mt-3 text-[13px] text-muted-foreground">
                {jumlahLokasiMasalah > rooms.length &&
                    `Menampilkan ${rooms.length} dari ${jumlahLokasiMasalah} lokasi. `}
                Untuk melihat barang di lokasi tertentu, buka{" "}
                <Link href={inventarisHref} className="text-primary underline">
                    Inventaris
                </Link>{" "}
                lalu pilih lokasinya.
            </p>
        </>
    );
}
