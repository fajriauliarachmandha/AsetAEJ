// Lencana kecil: jumlah rusak dan jumlah belum lengkap.
// aman = tampilkan "Semua baik" kalau tidak ada masalah.
export default function IssueBadges({
    rusak = 0,
    belumLengkap = 0,
    aman = false,
}) {
    if (rusak === 0 && belumLengkap === 0) {
        if (!aman) return null;

        return (
            <span className="rounded-full bg-[#34c759]/15 px-2.5 py-0.5 text-xs font-medium text-[#1f8a3b]">
                Semua baik
            </span>
        );
    }

    return (
        <>
            {rusak > 0 && (
                <span className="rounded-full bg-[#ff3b30]/10 px-2.5 py-0.5 text-xs font-medium text-[#d70015]">
                    {rusak} rusak
                </span>
            )}
            {belumLengkap > 0 && (
                <span className="rounded-full bg-[#ff9500]/15 px-2.5 py-0.5 text-xs font-medium text-[#b25f00]">
                    {belumLengkap} belum lengkap
                </span>
            )}
        </>
    );
}
