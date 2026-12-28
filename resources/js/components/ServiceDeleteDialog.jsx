import { useState } from "react";
import { router } from "@inertiajs/react";
import ConfirmDialog from "@/components/ConfirmDialog";
import { formatDate } from "@/lib/format";

// service = riwayat servis yang akan dihapus, null = dialog tertutup
export default function ServiceDeleteDialog({ service, onClose }) {
    const [processing, setProcessing] = useState(false);

    function hapus() {
        router.delete(`/admin/services/${service.id}`, {
            preserveScroll: true,
            onStart: () => setProcessing(true),
            onFinish: () => {
                setProcessing(false);
                onClose();
            },
        });
    }

    return (
        <ConfirmDialog
            open={Boolean(service)}
            mood="warning"
            title="Hapus riwayat servis?"
            description={
                service && (
                    <>
                        Servis <b>{service.keluhan}</b> (
                        {formatDate(service.tanggal)}) akan dihapus permanen.
                        Tindakan ini tidak bisa dibatalkan.
                    </>
                )
            }
            confirmLabel="Hapus Permanen"
            destructive
            processing={processing}
            onConfirm={hapus}
            onCancel={onClose}
        />
    );
}
