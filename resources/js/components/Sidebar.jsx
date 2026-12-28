import { Link, router, usePage } from "@inertiajs/react";
import { History, LayoutDashboard, LogOut, Package, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { inisial } from "@/lib/format";

export const menus = {
    admin: [
        { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
        { label: "Inventaris", href: "/admin/assets", icon: Package },
        { label: "Riwayat", href: "/admin/riwayat", icon: History },
        { label: "Pengguna", href: "/admin/users", icon: Users },
    ],
    staf: [
        { label: "Dashboard", href: "/staf/dashboard", icon: LayoutDashboard },
        { label: "Inventaris", href: "/staf/assets", icon: Package },
        { label: "Riwayat", href: "/staf/riwayat", icon: History },
    ],
};
export default function Sidebar({ role }) {
    const { url, props } = usePage();
    const user = props.auth.user;

    return (
        <nav className="flex h-full flex-col gap-1 p-3">
            <div className="mb-3 flex items-center gap-2.5 px-2 pt-2">
                <img src="/images/logo-aej.png" alt="" className="h-8 w-auto" />
                <span className="text-[17px] font-semibold tracking-[-0.01em]">
                    Aset AEJ
                </span>
            </div>

            {menus[role].map((menu) => {
                const aktif = url.startsWith(menu.href);

                return (
                    <Link
                        key={menu.href}
                        href={menu.href}
                        className={cn(
                            "flex h-10 items-center gap-2.5 rounded-[10px] px-3 text-[15px] transition-colors",
                            aktif
                                ? "bg-primary/10 font-medium text-primary"
                                : "text-foreground hover:bg-black/5",
                        )}
                    >
                        <menu.icon className="size-[18px]" />
                        {menu.label}
                    </Link>
                );
            })}

            {/* profil dan tombol keluar, menempel di bagian bawah */}
            <div className="mt-auto border-t pt-3">
                <div className="flex items-center gap-3 px-2 py-2">
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {inisial(user.name)}
                    </span>
                    <div className="min-w-0 leading-tight">
                        <p className="truncate text-sm font-medium">
                            {user.name}
                        </p>
                        <p className="truncate text-[13px] text-muted-foreground">
                            {user.jabatan}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={() => router.post("/logout")}
                    className="mt-1 flex h-10 w-full items-center gap-2.5 rounded-[10px] px-3 text-[15px] text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground active:bg-black/10"
                >
                    <LogOut className="size-[18px]" />
                    Keluar
                </button>
            </div>
        </nav>
    );
}
