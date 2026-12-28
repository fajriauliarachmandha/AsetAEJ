import { useId, useRef } from "react";
import BottomDrawer from "@/components/BottomDrawer";
import QuestVisor from "@/components/QuestVisor";

// Tombol bulat ala Apple, selebar drawer
function ModalButton({ variant = "gray", className = "", ...props }) {
    const gaya = {
        gray: { backgroundColor: "var(--sys-fill)", color: "var(--sys-label)" },
        filled: { backgroundColor: "var(--sys-blue)", color: "#ffffff" },
        destructive: { backgroundColor: "var(--sys-red)", color: "#ffffff" },
    };

    return (
        <button
            type="button"
            style={gaya[variant]}
            className={
                "inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-5 text-[15px] font-semibold tracking-[-0.01em] transition hover:brightness-105 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#007aff] disabled:pointer-events-none disabled:opacity-40 " +
                className
            }
            {...props}
        />
    );
}

export default function ConfirmDialog({
    open,
    mood = "warning", // info | success | warning | error
    title,
    description,
    confirmLabel = "Ya",
    cancelLabel = "Batal",
    destructive = false, // true = tombol konfirmasi merah
    processing = false,
    onConfirm,
    onCancel,
}) {
    const idJudul = useId();
    const idIsi = useId();

    // Simpan isi terakhir supaya teks tidak kosong saat animasi tutup berjalan
    const terakhir = useRef(null);
    if (open) {
        terakhir.current = {
            mood,
            title,
            description,
            confirmLabel,
            cancelLabel,
            destructive,
        };
    }
    const isi = terakhir.current;

    if (!isi) return null;

    return (
        <BottomDrawer
            open={open}
            onClose={onCancel}
            locked={processing}
            role="alertdialog"
            labelledBy={idJudul}
            describedBy={idIsi}
        >
            <div className="space-y-4 text-center">
                <div className="mx-auto flex h-14 w-20 items-center justify-center">
                    <QuestVisor mood={isi.mood} className="h-full w-full" />
                </div>

                <div className="space-y-1.5">
                    <h2
                        id={idJudul}
                        className="text-[19px] font-bold leading-snug tracking-[-0.022em]"
                        style={{ color: "var(--sys-label)" }}
                    >
                        {isi.title}
                    </h2>
                    <p
                        id={idIsi}
                        className="apple-label-secondary text-[13.5px] leading-relaxed [&_b]:font-semibold [&_b]:text-[#1d1d1f]"
                    >
                        {isi.description}
                    </p>
                </div>

                <div className="flex flex-col gap-2.5 pt-2 md:flex-row-reverse">
                    <ModalButton
                        variant={isi.destructive ? "destructive" : "filled"}
                        onClick={onConfirm}
                        disabled={processing}
                    >
                        {processing ? "Memproses..." : isi.confirmLabel}
                    </ModalButton>
                    <ModalButton
                        variant="gray"
                        onClick={onCancel}
                        disabled={processing}
                        autoFocus
                    >
                        {isi.cancelLabel}
                    </ModalButton>
                </div>
            </div>
        </BottomDrawer>
    );
}
