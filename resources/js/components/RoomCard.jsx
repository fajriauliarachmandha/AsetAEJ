import { Card } from "@/components/ui/card";
import IssueBadges from "@/components/IssueBadges";

export default function RoomCard({ rooms, kosong }) {
    if (rooms.length === 0) {
        return (
            <Card className="py-10 text-center text-sm text-muted-foreground">
                {kosong}
            </Card>
        );
    }

    return (
        <Card className="gap-0 py-0">
            <ul className="divide-y">
                {rooms.map((room) => (
                    <li key={room.name} className="px-5 py-3">
                        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                            <div className="min-w-0">
                                <p className="truncate font-medium">
                                    {room.name}
                                </p>
                                <p className="text-[13px] text-muted-foreground">
                                    {room.total} barang · {room.persen_baik}%
                                    baik
                                </p>
                            </div>

                            <div className="flex shrink-0 flex-wrap gap-1.5">
                                <IssueBadges
                                    rusak={room.rusak}
                                    belumLengkap={room.belum_lengkap}
                                />
                            </div>
                        </div>

                        <div className="mt-2 h-1 rounded-full bg-muted">
                            <div
                                className="h-full rounded-full bg-[#34c759]"
                                style={{ width: `${room.persen_baik}%` }}
                            />
                        </div>
                    </li>
                ))}
            </ul>
        </Card>
    );
}
