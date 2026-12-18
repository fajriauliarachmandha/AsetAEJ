import { Badge } from "@/components/ui/badge";

const styles = {
    Baik: "bg-[#34c759]/15 text-[#1f7a36]",
    "Rusak ringan": "bg-[#ff9500]/15 text-[#a85a00]",
    "Tidak berfungsi": "bg-[#ff3b30]/12 text-[#c4261d]",
    "Belum diperiksa": "bg-[rgba(118,118,128,0.14)] text-[#55555a]",
};

export default function ConditionBadge({ kondisi }) {
    return <Badge className={styles[kondisi]}>{kondisi}</Badge>;
}
