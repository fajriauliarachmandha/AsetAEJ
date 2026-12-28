import { useState } from "react";
import { UserPlus } from "lucide-react";
import AppLayout from "@/Layouts/AppLayout";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import UserList from "@/components/UserList";
import UserDialog from "@/components/UserDialog";
import UserDeleteDialog from "@/components/UserDeleteDialog";

export default function Index({ users }) {
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState(null); // null = mode tambah
    const [deleting, setDeleting] = useState(null); // null = dialog hapus tertutup

    function tambah() {
        setEditing(null);
        setOpen(true);
    }

    function edit(user) {
        setEditing(user);
        setOpen(true);
    }

    return (
        <AppLayout>
            <PageHeader
                title="Pengguna"
                description="Kelola akun Admin dan Staf yang bisa masuk ke aplikasi"
            >
                <Button onClick={tambah}>
                    <UserPlus className="h-4 w-4" />
                    Tambah Pengguna
                </Button>
            </PageHeader>

            <UserList users={users} onEdit={edit} onDelete={setDeleting} />

            <UserDialog open={open} onOpenChange={setOpen} user={editing} />
            <UserDeleteDialog
                user={deleting}
                onClose={() => setDeleting(null)}
            />
        </AppLayout>
    );
}
