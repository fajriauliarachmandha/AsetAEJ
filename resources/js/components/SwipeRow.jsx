import { useRef, useState } from "react";
import { Trash2 } from "lucide-react";

const LEBAR_AKSI = 88; // lebar tombol Hapus (px)
const BATAS_PENUH = 0.55; // digeser lewat 55% lebar baris = geser mentok
const KURVA = "0.35s cubic-bezier(0.32, 0.72, 0, 1)"; // cepat di awal, melambat halus

// Baris yang bisa digeser ke kiri.
// Geser pendek: tombol aksi terbuka. Geser mentok lalu lepas: aksi langsung jalan.
export default function SwipeRow({
    children,
    label = "Hapus",
    onAction,
    terbuka,
    onBuka,
    onTutup,
}) {
    const [geser, setGeser] = useState(null); // posisi saat dipegang, null = dilepas
    const [penuh, setPenuh] = useState(false);
    // data gerakan jari, disimpan di ref supaya selalu yang terbaru
    const tarik = useRef({ aktif: false, bergeser: false });

    const posisi = geser ?? (terbuka ? -LEBAR_AKSI : 0);
    const lebarMerah = Math.max(LEBAR_AKSI, -posisi);

    function saatTekan(e) {
        if (!e.isPrimary) return; // abaikan jari kedua

        // ambil posisi yang sedang tampil, supaya baris bisa "ditangkap" saat masih bergerak
        const sekarang = new DOMMatrix(
            getComputedStyle(e.currentTarget).transform,
        ).m41;

        tarik.current = {
            aktif: true,
            bergeser: false,
            x: e.clientX,
            y: e.clientY,
            awal: sekarang,
            posisi: sekarang,
            lebar: e.currentTarget.offsetWidth,
            penuh: false,
        };
        setGeser(sekarang);
    }

    function saatGerak(e) {
        const t = tarik.current;
        if (!t.aktif) return;

        const dx = e.clientX - t.x;
        const dy = e.clientY - t.y;

        if (!t.bergeser) {
            // hanya gerakan mendatar, supaya menggulir daftar tidak ikut menggeser
            if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) return;

            t.bergeser = true;
            e.currentTarget.setPointerCapture(e.pointerId);
        }

        t.posisi = Math.min(0, Math.max(-t.lebar, t.awal + dx));

        const sudahPenuh = -t.posisi > t.lebar * BATAS_PENUH;
        if (sudahPenuh !== t.penuh) {
            t.penuh = sudahPenuh;
            setPenuh(sudahPenuh);
            if (sudahPenuh) navigator.vibrate?.(10); // getar kecil (tidak ada di iPhone)
        }

        setGeser(t.posisi);
    }

    // batal = true kalau gerakan diambil alih browser, aksi tidak boleh jalan
    function selesai(batal) {
        const t = tarik.current;
        if (!t.aktif) return;
        t.aktif = false;

        setGeser(null);
        setPenuh(false);

        if (!t.bergeser) return; // hanya ketukan biasa

        if (t.penuh && !batal) {
            onTutup();
            onAction();
        } else if (t.posisi < -LEBAR_AKSI / 2 && !batal) {
            onBuka();
        } else {
            onTutup();
        }
    }

    // Mencegah halaman detail terbuka setelah menggeser, atau saat baris sedang terbuka
    function saatKlik(e) {
        if (tarik.current.bergeser) {
            e.preventDefault();
            e.stopPropagation();
            tarik.current.bergeser = false;
            return;
        }

        if (terbuka) {
            e.preventDefault();
            e.stopPropagation();
            onTutup();
        }
    }

    return (
        <div className="relative overflow-hidden">
            {/* area merah di belakang baris, melebar mengikuti geseran */}
            <button
                type="button"
                aria-label={label}
                onFocus={onBuka}
                onClick={() => {
                    onTutup();
                    onAction();
                }}
                style={{
                    width: lebarMerah,
                    transition: geser === null ? `width ${KURVA}` : "none",
                }}
                className="absolute inset-y-0 right-0 bg-[#ff3b30] text-[12px] font-semibold text-white active:brightness-90 motion-reduce:transition-none!"
            >
                {/* saat mentok, ikon meloncat ke tepi baris */}
                <span
                    style={{
                        width: LEBAR_AKSI,
                        transform: `translateX(${penuh ? LEBAR_AKSI - lebarMerah : 0}px)`,
                    }}
                    className="absolute inset-y-0 right-0 flex flex-col items-center justify-center gap-1 transition-transform duration-200 ease-out motion-reduce:transition-none"
                >
                    <Trash2
                        className={`size-5 transition-transform duration-150 ${penuh ? "scale-125" : ""}`}
                    />
                    {label}
                </span>
            </button>

            {/* baris yang bergeser, latarnya harus solid */}
            <div
                onPointerDown={saatTekan}
                onPointerMove={saatGerak}
                onPointerUp={() => selesai(false)}
                onPointerCancel={() => selesai(true)}
                onClickCapture={saatKlik}
                style={{
                    transform: `translateX(${posisi}px)`,
                    transition: geser === null ? `transform ${KURVA}` : "none",
                    touchAction: "pan-y",
                }}
                className="relative select-none bg-card motion-reduce:transition-none!"
            >
                {children}
            </div>
        </div>
    );
}
