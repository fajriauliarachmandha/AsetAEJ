import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const DURASI_TUTUP = 220; // ms, sama dengan lama animasi tutup di app.css

export default function BottomDrawer({
    open,
    onClose,
    locked = false, // true = tidak bisa ditutup (misalnya saat sedang memproses)
    role = "dialog",
    labelledBy,
    describedBy,
    children,
}) {
    const [tampil, setTampil] = useState(open); // tetap ada selama animasi tutup
    const [menutup, setMenutup] = useState(false);
    const [geser, setGeser] = useState(0); // jarak tarikan ke bawah (px)
    const [ditarik, setDitarik] = useState(false);
    const titikAwal = useRef(0);

    // Saat ditutup, drawer tetap dirender sebentar supaya animasi tutupnya terlihat
    useEffect(() => {
        if (open) {
            setTampil(true);
            setMenutup(false);
            setGeser(0);
            return;
        }

        if (!tampil) return;

        setMenutup(true);
        const timer = setTimeout(() => {
            setTampil(false);
            setMenutup(false);
            setGeser(0);
        }, DURASI_TUTUP);

        return () => clearTimeout(timer);
    }, [open]);

    // Tombol Esc menutup drawer, dan halaman di belakang tidak ikut bergulir
    useEffect(() => {
        if (!open) return;

        function saatTombol(e) {
            if (e.key !== "Escape") return;

            // dihentikan di sini supaya dialog di belakangnya (misalnya form edit) tidak ikut tertutup
            e.stopPropagation();
            if (!locked) onClose();
        }

        const overflowLama = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", saatTombol, true);

        return () => {
            document.body.style.overflow = overflowLama;
            document.removeEventListener("keydown", saatTombol, true);
        };
    }, [open, locked, onClose]);

    // Tarik pegangan di atas drawer ke bawah untuk menutup
    function mulaiTarik(e) {
        if (locked) return;
        titikAwal.current = e.clientY;
        setDitarik(true);
        e.currentTarget.setPointerCapture(e.pointerId);
    }

    function tarik(e) {
        if (!ditarik) return;
        setGeser(Math.max(0, e.clientY - titikAwal.current));
    }

    function lepas() {
        if (!ditarik) return;
        setDitarik(false);

        if (geser > 90) {
            onClose(); // cukup jauh ditarik: tutup
        } else {
            setGeser(0); // kembali ke posisi semula
        }
    }

    if (!open && !tampil) return null;

    return createPortal(
        <div
            role={role}
            aria-modal="true"
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-4"
        >
            {/* area gelap: ketuk untuk menutup */}
            <div
                onClick={() => !locked && onClose()}
                className={
                    "absolute inset-0 bg-black/28 backdrop-blur-[8px] " +
                    (menutup ? "a-fade-out" : "a-fade-in")
                }
            />

            <div
                style={{
                    transform: geser ? `translateY(${geser}px)` : undefined,
                    transition: ditarik ? "none" : "transform 0.2s ease-out",
                }}
                className={
                    "apple-glass-thick relative w-full rounded-t-[28px] px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:max-w-[360px] md:rounded-[32px] md:px-6 md:pb-6 md:pt-6 " +
                    (menutup ? "a-drawer-exit" : "a-drawer-enter")
                }
            >
                {/* pegangan tarik: hanya di HP */}
                <div
                    aria-hidden="true"
                    onPointerDown={mulaiTarik}
                    onPointerMove={tarik}
                    onPointerUp={lepas}
                    onPointerCancel={lepas}
                    className="flex h-8 cursor-grab touch-none items-center justify-center md:hidden"
                >
                    <span className="h-1.5 w-10 rounded-full bg-black/20" />
                </div>

                {children}
            </div>
        </div>,
        document.body,
    );
}
