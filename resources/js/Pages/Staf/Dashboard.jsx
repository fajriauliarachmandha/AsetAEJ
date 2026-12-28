import AppLayout from "@/Layouts/AppLayout";
import DashboardView from "@/components/DashboardView";

export default function Dashboard({
    stats,
    kategori,
    rooms,
    jumlah_lokasi_masalah,
}) {
    return (
        <AppLayout>
            <DashboardView
                stats={stats}
                kategori={kategori}
                rooms={rooms}
                jumlahLokasiMasalah={jumlah_lokasi_masalah}
            />
        </AppLayout>
    );
}
