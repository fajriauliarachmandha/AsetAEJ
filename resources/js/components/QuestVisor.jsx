import { useEffect, useId, useRef, useState } from "react";

// Empat suasana wajah visor yang dipakai aplikasi ini
export const MOODS = {
    info: {
        label: "Info",
        color: "var(--sys-blue)",
        softBg: "rgba(0, 122, 255, 0.13)",
        anim: "",
        blink: "full",
        mata: (
            <>
                <path
                    d="M 38 23 Q 48 16 58 22"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M 82 22 Q 92 16 102 23"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                />
                <rect
                    x="43"
                    y="31"
                    width="10"
                    height="23"
                    rx="5"
                    fill="currentColor"
                />
                <rect
                    x="87"
                    y="31"
                    width="10"
                    height="23"
                    rx="5"
                    fill="currentColor"
                />
            </>
        ),
    },
    success: {
        label: "Berhasil",
        color: "var(--sys-green)",
        softBg: "rgba(52, 199, 89, 0.14)",
        anim: "a-anim-success",
        blink: "squash",
        mata: (
            <>
                <path
                    d="M 31 46 Q 46 28 61 46"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M 79 46 Q 94 28 109 46"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    fill="none"
                />
            </>
        ),
    },
    warning: {
        label: "Peringatan",
        color: "var(--sys-orange)",
        softBg: "rgba(255, 149, 0, 0.14)",
        anim: "a-anim-warning",
        blink: "full",
        mata: (
            <>
                <line
                    x1="25"
                    y1="43"
                    x2="57"
                    y2="36"
                    stroke="currentColor"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                />
                <rect
                    x="38"
                    y="39"
                    width="17"
                    height="10"
                    rx="2.5"
                    fill="currentColor"
                />
                <line
                    x1="80"
                    y1="39"
                    x2="115"
                    y2="30"
                    stroke="currentColor"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                />
                <rect
                    x="82"
                    y="36"
                    width="20"
                    height="15"
                    rx="3"
                    fill="currentColor"
                />
            </>
        ),
    },
    error: {
        label: "Gagal",
        color: "var(--sys-red)",
        softBg: "rgba(255, 59, 48, 0.13)",
        anim: "a-anim-error",
        blink: "squash",
        mata: (
            <>
                <path
                    d="M 33 28 L 57 52 M 57 28 L 33 52"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M 83 28 L 107 52 M 107 28 L 83 52"
                    stroke="currentColor"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    fill="none"
                />
            </>
        ),
    },
};

// Wajah visor yang berkedip dan matanya mengikuti kursor.
// Matikan dengan followCursor={false} atau autoBlink={false}.
export default function QuestVisor({
    mood = "info",
    followCursor = true,
    autoBlink = true,
    className = "w-14 h-8",
    onClick,
}) {
    const clipId = useId();
    const svgRef = useRef(null);
    const [blinkState, setBlinkState] = useState("none");
    const [popped, setPopped] = useState(false);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const suasana = MOODS[mood] || MOODS.info;

    // kedip acak setiap 2 sampai 6 detik
    useEffect(() => {
        if (!autoBlink) {
            setBlinkState("none");
            return;
        }

        let hidup = true;
        let timerBuka = null;
        let timerTutup = null;

        const jadwalkan = () => {
            const tunggu = 2300 + Math.random() * 3400;
            timerTutup = setTimeout(() => {
                if (!hidup) return;
                setBlinkState(suasana.blink === "full" ? "blink" : "squash");
                timerBuka = setTimeout(() => {
                    if (!hidup) return;
                    setBlinkState("none");
                    jadwalkan();
                }, 140);
            }, tunggu);
        };

        jadwalkan();
        return () => {
            hidup = false;
            clearTimeout(timerTutup);
            clearTimeout(timerBuka);
        };
    }, [autoBlink, suasana.blink]);

    // mata melirik ke arah kursor
    useEffect(() => {
        if (!followCursor) {
            setOffset({ x: 0, y: 0 });
            return;
        }

        let rafId = null;

        const saatGerak = (e) => {
            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                rafId = null;
                const el = svgRef.current;
                if (!el) return;

                const kotak = el.getBoundingClientRect();
                if (kotak.width === 0 || kotak.height === 0) return;

                const dx = e.clientX - (kotak.left + kotak.width / 2);
                const dy = e.clientY - (kotak.top + kotak.height / 2);
                const jarak = Math.min(Math.hypot(dx, dy) / 260, 1);
                const sudut = Math.atan2(dy, dx);

                setOffset({
                    x: Math.cos(sudut) * 7 * jarak,
                    y: Math.sin(sudut) * 4.5 * jarak,
                });
            });
        };

        window.addEventListener("pointermove", saatGerak, { passive: true });
        return () => {
            window.removeEventListener("pointermove", saatGerak);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [followCursor]);

    // klik: wajah "melenting"
    function handleClick(e) {
        setPopped(false);
        setTimeout(() => setPopped(true), 10);
        setTimeout(() => setPopped(false), 360);
        if (onClick) onClick(e);
    }

    let kelasKedip = "";
    if (blinkState === "blink") kelasKedip = "a-visor-blinking";
    else if (blinkState === "squash") kelasKedip = "a-visor-squash";

    return (
        <svg
            ref={svgRef}
            viewBox="0 0 140 80"
            fill="none"
            onClick={handleClick}
            role="img"
            aria-label={suasana.label}
            style={{ color: suasana.color }}
            className={`cursor-pointer select-none overflow-visible ${suasana.anim} ${kelasKedip} ${popped ? "a-anim-pop" : ""} ${className}`}
        >
            <defs>
                <clipPath id={clipId}>
                    <rect x="9" y="9" width="122" height="62" rx="31" />
                </clipPath>
            </defs>
            <rect
                x="6"
                y="6"
                width="128"
                height="68"
                rx="34"
                stroke="currentColor"
                strokeWidth="5.5"
            />
            <g clipPath={`url(#${clipId})`}>
                <g
                    style={{
                        transform: `translate(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px)`,
                        transition:
                            "transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                >
                    <g className="a-eye-blink">{suasana.mata}</g>
                </g>
            </g>
        </svg>
    );
}
