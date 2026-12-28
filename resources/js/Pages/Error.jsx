import { Head, Link } from "@inertiajs/react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const teks = {
    403: {
        judul: "Akses ditolak",
        isi: "Kamu tidak punya izin untuk membuka halaman ini.",
    },
    404: {
        judul: "Halaman tidak ditemukan",
        isi: "Alamat yang kamu buka tidak ada atau sudah dipindahkan.",
    },
    500: {
        judul: "Terjadi kesalahan",
        isi: "Ada masalah di server. Coba lagi beberapa saat lagi.",
    },
    503: {
        judul: "Sedang dalam pemeliharaan",
        isi: "Sistem sedang diperbarui. Coba lagi sebentar lagi.",
    },
};

export default function ErrorPage({ status, scan }) {
    const info = teks[status] ?? teks[500];
    const barangHilang = status === 404 && scan;

    const judul = barangHilang ? "Barang tidak ditemukan" : info.judul;
    const isi = barangHilang
        ? "Kode aset ini tidak terdaftar. Barangnya mungkin sudah dihapus, atau stiker QR-nya rusak."
        : info.isi;

    return (
        <>
            <Head title={judul} />

            <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-10 text-center">
                <img
                    src="/images/logo-aej.png"
                    alt="Logo AEJ"
                    className="h-16 w-auto"
                />

                <p className="mt-8 text-[5rem] font-bold leading-none tracking-[-0.04em] text-foreground/15 tabular-nums">
                    {status}
                </p>
                <h1 className="mt-2 text-[2rem] font-bold leading-[1.1] tracking-[-0.022em]">
                    {judul}
                </h1>
                <p className="mt-2 max-w-sm text-[15px] text-muted-foreground">
                    {isi}
                </p>

                {barangHilang ? (
                    <p className="mt-8 text-[13px] text-muted-foreground">
                        Hubungi petugas General Affair untuk bantuan.
                    </p>
                ) : (
                    <div className="mt-8 flex w-full max-w-xs flex-col gap-2 sm:max-w-none sm:flex-row sm:justify-center">
                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className={cn(
                                buttonVariants({ variant: "secondary" }),
                                "h-11 sm:h-9",
                            )}
                        >
                            Kembali
                        </button>
                        <Link
                            href="/"
                            className={cn(buttonVariants(), "h-11 sm:h-9")}
                        >
                            Ke Beranda
                        </Link>
                    </div>
                )}
            </div>
        </>
    );
}
