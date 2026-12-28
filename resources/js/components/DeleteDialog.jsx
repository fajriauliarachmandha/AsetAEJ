import ConfirmDialog from "@/components/ConfirmDialog";

export default function DeleteDialog({
    open,
    onOpenChange,
    asset,
    onConfirm,
    processing = false,
}) {
    const servis = asset ? asset.riwayat_servis.length : 0;

    return (
        <ConfirmDialog
            open={open && Boolean(asset)}
            mood="warning"
            title="Hapus barang secara permanen?"
            description={
                asset && (
                    <>
                        <b>{asset.nama_barang}</b> ({asset.kode_aset}) akan
                        dihapus
                        {servis > 0
                            ? ` beserta ${servis} riwayat servisnya`
                            : ""}
                        . Stiker QR barang ini tidak akan bisa dipakai lagi.
                        Tindakan ini tidak bisa dibatalkan.
                    </>
                )
            }
            confirmLabel="Hapus Permanen"
            destructive
            processing={processing}
            onConfirm={onConfirm}
            onCancel={() => onOpenChange(false)}
        />
    );
}
