import { ClipboardList, CircleCheck, Wrench } from "lucide-react";
import AppLayout from "@/Layouts/AppLayout";
import PageHeader from "@/components/PageHeader";
import StatCard from "@/components/StatCard";
import RoomCard from "@/components/RoomCard";

export default function Dashboard({ stats, rooms }) {
    return (
        <AppLayout>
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

            <h2 className="mb-3 mt-8 text-[1.375rem] font-semibold tracking-[-0.012em]">
                Per Lokasi
            </h2>

            <RoomCard rooms={rooms} />
        </AppLayout>
    );
}
