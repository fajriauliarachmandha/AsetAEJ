import { useState } from "react";
import { router } from "@inertiajs/react";
import ConfirmDialog from "@/components/ConfirmDialog";

// user = pengguna yang akan dihapus, null = dialog tertutup
export default function UserDeleteDialog({ user, onClose }) {
    const [processing, setProcessing] = useState(false);

    function hapus() {
        router.delete(`/admin/users/${user.id}`, {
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
            open={Boolean(user)}
            mood="warning"
            title="Hapus pengguna?"
            description={
                user && (
                    <>
                        Akun <b>{user.name}</b> akan dihapus dan tidak bisa
                        masuk lagi. Tindakan ini tidak bisa dibatalkan.
                    </>
                )
            }
            confirmLabel="Hapus"
            destructive
            processing={processing}
            onConfirm={hapus}
            onCancel={onClose}
        />
    );
}
