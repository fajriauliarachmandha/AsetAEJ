import { useRef, useState } from "react";
import { Camera, ImagePlus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { kecilkanFoto } from "@/lib/foto";

export default function PhotoInput({ value, onChange }) {
    const kameraRef = useRef(null);
    const galeriRef = useRef(null);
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

    return (
        <div className="space-y-2">
            {value ? (
                <img
                    src={value}
                    alt="Foto barang"
                    className="max-h-48 w-full rounded-md border object-cover"
                />
            ) : (
                <div className="flex h-28 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
                    Belum ada foto
                </div>
            )}

            <div className="flex flex-wrap gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => kameraRef.current.click()}
                >
                    <Camera className="h-4 w-4" />
                    Ambil Foto
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => galeriRef.current.click()}
                >
                    <ImagePlus className="h-4 w-4" />
                    Pilih dari Galeri
                </Button>
                {value && (
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => onChange("")}
                    >
                        <Trash2 className="h-4 w-4" />
                        Hapus
                    </Button>
                )}
            </div>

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
