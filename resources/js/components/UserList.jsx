import { usePage } from "@inertiajs/react";
import { Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { inisial } from "@/lib/format";

export default function UserList({ users, onEdit, onDelete }) {
    const saya = usePage().props.auth.user.email;

    return (
        <Card className="gap-0 py-0">
            <ul className="divide-y">
                {users.map((user) => {
                    const akunSendiri = user.email === saya;

                    return (
                        <li
                            key={user.id}
                            className="flex items-center gap-3 px-5 py-3"
                        >
                            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                                {inisial(user.name)}
                            </span>

                            <div className="min-w-0 flex-1">
                                <p className="truncate font-medium">
                                    {user.name}
                                    {akunSendiri && (
                                        <span className="ml-1.5 text-[13px] font-normal text-muted-foreground">
                                            (Anda)
                                        </span>
                                    )}
                                </p>
                                <p className="truncate text-[13px] text-muted-foreground">
                                    {user.jabatan} · {user.email}
                                </p>
                            </div>

                            {user.role === "admin" ? (
                                <Badge className="bg-primary/10 text-[#0058b0]">
                                    Admin
                                </Badge>
                            ) : (
                                <Badge className="bg-[rgba(118,118,128,0.14)] text-[#55555a]">
                                    Staf
                                </Badge>
                            )}

                            <div className="flex shrink-0">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    aria-label={`Edit ${user.name}`}
                                    onClick={() => onEdit(user)}
                                >
                                    <Pencil className="size-4" />
                                </Button>

                                {/* akun sendiri tidak bisa dihapus */}
                                {!akunSendiri && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        aria-label={`Hapus ${user.name}`}
                                        onClick={() => onDelete(user)}
                                    >
                                        <Trash2 className="size-4 text-[#d70015]" />
                                    </Button>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>
        </Card>
    );
}
