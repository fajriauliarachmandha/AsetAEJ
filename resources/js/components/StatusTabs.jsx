import { cn } from "@/lib/utils";

export default function StatusTabs({ assets, tab, setTab }) {
    const tabs = [
        { value: "semua", label: "Semua", count: assets.length },
        {
            value: "Belum Dilengkapi",
            label: "Belum Lengkap",
            count: assets.filter(
                (a) => a.status_kelengkapan === "Belum Dilengkapi",
            ).length,
        },
        {
            value: "Lengkap",
            label: "Lengkap",
            count: assets.filter((a) => a.status_kelengkapan === "Lengkap")
                .length,
        },
    ];

    const index = tabs.findIndex((t) => t.value === tab);

    return (
        <div
            role="tablist"
            className="relative grid w-full grid-cols-3 rounded-[10px] bg-[rgba(118,118,128,0.12)] p-0.5 sm:max-w-md"
        >
            {/* penanda yang bergeser mengikuti tab aktif */}
            <span
                aria-hidden="true"
                className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-[8px] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.12),0_0_0_0.5px_rgba(0,0,0,0.04)] transition-transform duration-[250ms] ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                style={{ transform: `translateX(${index * 100}%)` }}
            />

            {tabs.map((t) => (
                <button
                    key={t.value}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.value}
                    onClick={() => setTab(t.value)}
                    className={cn(
                        "relative z-10 h-8 whitespace-nowrap rounded-[8px] px-2 text-[13px] font-medium transition-colors active:opacity-70",
                        tab === t.value
                            ? "text-foreground"
                            : "text-foreground/65",
                    )}
                >
                    {t.label}{" "}
                    <span className="tabular-nums text-muted-foreground">
                        {t.count}
                    </span>
                </button>
            ))}
        </div>
    );
}
