import { router, usePage } from "@inertiajs/react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { inisial } from "@/lib/format";

// Bar atas khusus HP dan tablet. Di desktop profil ada di sidebar.
export default function Navbar() {
    const { user } = usePage().props.auth;

    return (
        <header className="material sticky top-0 z-30 flex h-14 items-center gap-3 border-b px-4 lg:hidden">
            <span className="text-[17px] font-semibold tracking-[-0.01em]">
                Inventaris GA
            </span>

            <div className="ml-auto flex items-center gap-3">
                <div className="hidden text-right leading-tight sm:block">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-[13px] text-muted-foreground">
                        {user.jabatan}
                    </p>
                </div>

                <span className="grid size-8 place-items-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {inisial(user.name)}
                </span>

                <Button
                    variant="ghost"
                    size="sm"
                    aria-label="Keluar"
                    onClick={() => router.post("/logout")}
                >
                    <LogOut className="size-4" />
                    <span className="hidden sm:inline">Keluar</span>
                </Button>
            </div>
        </header>
    );
}
