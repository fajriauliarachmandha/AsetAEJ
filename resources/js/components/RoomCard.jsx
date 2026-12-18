import { Card } from "@/components/ui/card";

export default function RoomCard({ rooms }) {
    return (
        <Card className="gap-0 py-0">
            <ul className="divide-y">
                {rooms.map((room) => (
                    <li
                        key={room.name}
                        className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:gap-6"
                    >
                        <div className="min-w-0 sm:w-1/3">
                            <p className="truncate font-medium">{room.name}</p>
                            <p className="text-[13px] text-muted-foreground">
                                {room.total} barang
                            </p>
                        </div>

                        <div className="flex-1">
                            <div className="mb-1 flex justify-between text-[13px] text-muted-foreground">
                                <span>Kondisi baik</span>
                                <span className="tabular-nums">
                                    {room.persen_baik}%
                                </span>
                            </div>
                            <div className="h-1.5 rounded-full bg-muted">
                                <div
                                    className="h-full rounded-full bg-[#34c759]"
                                    style={{ width: `${room.persen_baik}%` }}
                                />
                            </div>
                        </div>

                        <div className="flex gap-4 text-[13px] text-muted-foreground sm:w-56 sm:justify-end">
                            <span>
                                <b className="font-semibold text-foreground tabular-nums">
                                    {room.rusak}
                                </b>{" "}
                                rusak
                            </span>
                            <span>
                                <b className="font-semibold text-foreground tabular-nums">
                                    {room.belum_lengkap}
                                </b>{" "}
                                belum lengkap
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </Card>
    );
}
