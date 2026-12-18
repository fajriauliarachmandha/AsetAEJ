import GuestLayout from "@/Layouts/GuestLayout";
import AssetCard from "@/components/AssetCard";

export default function Scan({ asset }) {
    return (
        <GuestLayout>
            <AssetCard asset={asset} />
        </GuestLayout>
    );
}
