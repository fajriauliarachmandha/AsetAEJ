import { useId, useRef, useState } from "react";
import { Camera, ImagePlus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import BottomDrawer from "@/components/BottomDrawer";
import { kecilkanFoto } from "@/lib/foto";
import { cn } from "@/lib/utils";

// Satu baris pilihan di dalam drawer
function Pilihan({ icon: Icon, onClick, bahaya = false, children }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "flex min-h-[52px] w-full items-center gap-3 px-4 text-left text-[16px] transition-colors active:bg-black/10",
                bahaya ? "text-[#d70015]" : "text-[#1d1d1f]",
            )}
        >
            <Icon className="size-5" />
            {children}
        </button>
    );
}

export default function PhotoInput({ value, onChange }) {
    const idJudul = useId();
    const kameraRef = useRef(null);
    const galeriRef = useRef(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [error, setError] = useState("");

    async function handleFile(e) {
        const file = e.target.files[0];
        e.target.value = ""; // supaya foto yang sama bisa dipilih lagi
        if (!file) return;

        setError("");

        try {
            onChange(await kecilkanFoto(file));
        } catch (err) {
            setError(err.message);
        }
    }

    // tutup drawer dulu, lalu jalankan pilihannya
    function pilih(aksi) {
        setMenuOpen(false);
        aksi();
    }

    return (
        <div className="space-y-2">
            {value ? (
                <img
                    key={value}
                    src={value}
                    alt="Foto barang"
                    className="max-h-48 w-full rounded-md border object-cover animate-in fade-in-0 zoom-in-97 duration-200 motion-reduce:animate-none"
                />
            ) : (
                <div className="flex h-28 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
                    Belum ada foto
                </div>
            )}

            <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => setMenuOpen(true)}
            >
                <Camera className="size-4" />
                {value ? "Ganti Foto" : "Tambah Foto"}
            </Button>

            <BottomDrawer
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                labelledBy={idJudul}
            >
                <div className="space-y-3">
                    <h2
                        id={idJudul}
                        className="text-center text-[17px] font-semibold tracking-[-0.02em]"
                        style={{ color: "var(--sys-label)" }}
                    >
                        Foto Barang
                    </h2>

                    <div className="divide-y overflow-hidden rounded-2xl bg-white/70">
                        <Pilihan
                            icon={Camera}
                            onClick={() =>
                                pilih(() => kameraRef.current.click())
                            }
                        >
                            Ambil Foto
                        </Pilihan>
                        <Pilihan
                            icon={ImagePlus}
                            onClick={() =>
                                pilih(() => galeriRef.current.click())
                            }
                        >
                            Pilih dari Galeri
                        </Pilihan>

                        {value && (
                            <Pilihan
                                icon={Trash2}
                                bahaya
                                onClick={() => pilih(() => onChange(""))}
                            >
                                Hapus Foto
                            </Pilihan>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        style={{
                            backgroundColor: "var(--sys-fill)",
                            color: "var(--sys-label)",
                        }}
                        className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full text-[15px] font-semibold transition active:scale-[0.98]"
                    >
                        Batal
                    </button>
                </div>
            </BottomDrawer>

            <input
                ref={kameraRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                onChange={handleFile}
            />
            <input
                ref={galeriRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFile}
            />

            {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
    );
}
