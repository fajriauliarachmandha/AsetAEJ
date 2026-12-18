export default function GuestLayout({ children }) {
    return (
        <div className="min-h-screen bg-background">
            <header className="material sticky top-0 z-30 flex h-12 items-center justify-center gap-2 border-b">
                <img src="/images/logo-aej.png" alt="" className="h-6 w-auto" />
                <p className="text-[17px] font-semibold tracking-[-0.01em]">
                    Inventaris GA
                </p>
            </header>

            <main className="mx-auto max-w-md p-4">{children}</main>

            <footer className="pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-center text-[13px] text-muted-foreground">
                Sistem Inventaris Barang General Affair
            </footer>
        </div>
    );
}
