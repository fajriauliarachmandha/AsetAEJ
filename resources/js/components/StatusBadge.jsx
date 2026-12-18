import { Badge } from "@/components/ui/badge";

export default function StatusBadge({ status }) {
    if (status === "Lengkap") {
        return <Badge className="bg-primary/10 text-[#0058b0]">Lengkap</Badge>;
    }

    return (
        <Badge className="bg-[#ff9500]/15 text-[#a85a00]">
            Belum Dilengkapi
        </Badge>
    );
}
