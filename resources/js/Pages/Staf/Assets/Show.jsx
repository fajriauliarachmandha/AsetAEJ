import AppLayout from "@/Layouts/AppLayout";
import AssetDetail from "@/components/AssetDetail";

export default function Show({ asset }) {
    return (
        <AppLayout>
            <AssetDetail
                asset={asset}
                backHref="/staf/assets"
                bisaCatatServis
            />
        </AppLayout>
    );
}
