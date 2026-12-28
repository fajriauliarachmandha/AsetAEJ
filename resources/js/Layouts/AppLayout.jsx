import { usePage } from "@inertiajs/react";
import Sidebar, { menus } from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import BottomTabs from "@/components/BottomTabs";
import Toaster from "@/components/Toaster";

export default function AppLayout({ children }) {
    const role = usePage().props.auth.user.role;
    const adaTabBar = menus[role].length > 1;

    return (
        <div className="flex min-h-screen bg-background">
            <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r bg-white/60 lg:block">
                <Sidebar role={role} />
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <Navbar />
                <main
                    className={`flex-1 px-4 py-4 lg:px-10 lg:py-10 ${adaTabBar ? "pb-24 lg:pb-10" : ""}`}
                >
                    {/* isi dibatasi lebarnya supaya nyaman dibaca di layar besar */}
                    <div className="mx-auto w-full max-w-6xl">{children}</div>
                </main>
            </div>

            <BottomTabs role={role} />
            <Toaster />
        </div>
    );
}
