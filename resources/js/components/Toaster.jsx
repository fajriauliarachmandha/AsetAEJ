import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePage } from "@inertiajs/react";
import { X } from "lucide-react";
import QuestVisor, { MOODS } from "@/components/QuestVisor";
import { toast, tutupToast, useToasts } from "@/lib/toast";

function ToastItem({ item }) {
    const [berhenti, setBerhenti] = useState(false);
    const sisa = useRef(item.durasi);
    const mulai = useRef(Date.now());

    // timer hilang otomatis, berhenti selama kursor ada di atas toast
    useEffect(() => {
        if (berhenti) {
            sisa.current = Math.max(
                0,
                sisa.current - (Date.now() - mulai.current),
            );
            return;
        }

        mulai.current = Date.now();
        const timer = setTimeout(() => tutupToast(item.id), sisa.current);
        return () => clearTimeout(timer);
    }, [berhenti, item.id]);

    const suasana = MOODS[item.mood] || MOODS.info;

    return (
        <div
            role={item.mood === "error" ? "alert" : "status"}
            onMouseEnter={() => setBerhenti(true)}
            onMouseLeave={() => setBerhenti(false)}
            className="a-banner-enter apple-glass pointer-events-auto relative flex items-center gap-3 overflow-hidden rounded-[24px] p-3.5"
        >
            <QuestVisor mood={item.mood} className="w-12 shrink-0" />

            <div className="min-w-0 flex-1">
                <p
                    className="text-[14px] font-semibold leading-tight tracking-[-0.015em]"
                    style={{ color: "var(--sys-label)" }}
                >
                    {item.judul}
                </p>
                {item.isi && (
                    <p className="apple-label-secondary mt-0.5 line-clamp-3 text-[12.5px] leading-snug">
                        {item.isi}
                    </p>
                )}
            </div>

            <button
                type="button"
                onClick={() => tutupToast(item.id)}
                aria-label="Tutup notifikasi"
                style={{ color: "var(--sys-label-tertiary)" }}
                className="flex size-7 shrink-0 items-center justify-center rounded-full transition hover:bg-black/10"
            >
                <X className="size-3.5" />
            </button>

            {/* garis waktu di dasar toast */}
            <div
                className={
                    "a-progress-bar absolute bottom-0 left-0 h-[2.5px] w-full opacity-75 " +
                    (berhenti ? "a-progress-paused" : "")
                }
                style={{
                    backgroundColor: suasana.color,
                    animationDuration: item.durasi + "ms",
                }}
            />
        </div>
    );
}

export default function Toaster() {
    const daftar = useToasts();
    const page = usePage();

    // Pesan sukses dari server (redirect()->with('success', ...)) otomatis jadi toast
    useEffect(() => {
        const pesan = page.props.flash?.success;
        if (pesan) toast.success("Berhasil", pesan);
    }, [page]);

    return createPortal(
        <div className="pointer-events-none fixed inset-x-4 top-[max(1rem,env(safe-area-inset-top))] z-[60] flex flex-col gap-2.5 sm:left-auto sm:right-4 sm:w-[364px]">
            {daftar.map((item) => (
                <ToastItem key={item.id} item={item} />
            ))}
        </div>,
        document.body,
    );
}
