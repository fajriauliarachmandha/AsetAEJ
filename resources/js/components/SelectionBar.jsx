import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Bar aksi di bawah layar HP, muncul saat ada barang yang dipilih
export default function SelectionBar({ jumlah, onPrint, onClear }) {
    const tampil = jumlah > 0;

    return (
        <div
            aria-hidden={!tampil}
            className={cn(
                "material fixed inset-x-0 bottom-0 z-[45] flex items-center gap-3 border-t px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:hidden",
                tampil ? "translate-y-0" : "translate-y-full",
            )}
        >
            <div className="min-w-0 flex-1">
                <p className="text-[15px] font-semibold tabular-nums">
                    {jumlah} dipilih
                </p>
                <button
                    type="button"
                    tabIndex={tampil ? 0 : -1}
                    onClick={onClear}
                    className="text-[13px] text-primary active:opacity-60"
                >
                    Batalkan pilihan
                </button>
            </div>

            <Button tabIndex={tampil ? 0 : -1} onClick={onPrint}>
                <Printer className="size-4" />
                Cetak Stiker
            </Button>
        </div>
    );
}
