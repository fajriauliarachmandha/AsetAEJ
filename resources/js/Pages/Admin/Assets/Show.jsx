import AppLayout from "@/Layouts/AppLayout";
import AssetDetail from "@/components/AssetDetail";

export default function Show({ asset }) {
    return (
        <AppLayout>
            <AssetDetail
                asset={asset}
                backHref="/admin/assets"
                bisaHapusServis
            />
        </AppLayout>
    );
}
