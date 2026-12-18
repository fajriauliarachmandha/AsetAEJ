import { Link, usePage } from "@inertiajs/react";
import { cn } from "@/lib/utils";
import { menus } from "@/components/Sidebar";

export default function BottomTabs({ role }) {
    const { url } = usePage();
    const daftar = menus[role];

    // satu menu saja tidak perlu tab bar
    if (daftar.length < 2) return null;

    return (
        <nav className="material fixed inset-x-0 bottom-0 z-40 flex border-t pb-[env(safe-area-inset-bottom)] lg:hidden">
            {daftar.map((menu) => {
                const aktif = url.startsWith(menu.href);

                return (
                    <Link
                        key={menu.href}
                        href={menu.href}
                        className={cn(
                            "flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-medium active:opacity-60",
                            aktif ? "text-primary" : "text-muted-foreground",
                        )}
                    >
                        <menu.icon
                            className="size-6"
                            strokeWidth={aktif ? 2.25 : 1.75}
                        />
                        {menu.label}
                    </Link>
                );
            })}
        </nav>
    );
}
