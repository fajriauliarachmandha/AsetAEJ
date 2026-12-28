import { useState } from "react";
import { useForm, usePage } from "@inertiajs/react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import SelectField from "@/components/SelectField";

const ADMIN = "Admin (SPV)";
const STAF = "Staf";

// Satu kolom isian beserta label dan pesan salahnya
function Field({ id, label, error, wajib, children }) {
    return (
        <div className="space-y-1.5">
            <label htmlFor={id} className="text-sm font-medium">
                {label}
                {wajib && <span className="text-[#d70015]"> *</span>}
            </label>
            {children}
            {error && <p className="text-xs text-[#d70015]">{error}</p>}
        </div>
    );
}

// user = null  -> mode tambah
// user = {...} -> mode edit
function UserForm({ user, isSelf, onDone, onCancel }) {
    const edit = Boolean(user);

    const { data, setData, post, put, processing, errors } = useForm({
        name: user?.name ?? "",
        email: user?.email ?? "",
        jabatan: user?.jabatan ?? "",
        role: user?.role ?? "staf",
        password: "",
    });
    const [lihat, setLihat] = useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        const opsi = { preserveScroll: true, onSuccess: onDone };

        if (edit) {
            put(`/admin/users/${user.id}`, opsi);
        } else {
            post("/admin/users", opsi);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <Field id="name" label="Nama Lengkap" error={errors.name}>
                <Input
                    id="name"
                    value={data.name}
                    onChange={(e) => setData("name", e.target.value)}
                    autoFocus
                    wajib
                />
            </Field>

            <Field id="email" label="Email" error={errors.email}>
                <Input
                    id="email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData("email", e.target.value)}
                    wajib
                />
            </Field>

            {/* Akun sendiri: kolom Peran disembunyikan supaya tidak terkunci */}
            <div className={`grid gap-3 ${isSelf ? "" : "sm:grid-cols-2"}`}>
                <Field id="jabatan" label="Jabatan" error={errors.jabatan}>
                    <Input
                        id="jabatan"
                        value={data.jabatan}
                        onChange={(e) => setData("jabatan", e.target.value)}
                        placeholder="Contoh: Staf General Affair"
                        wajib
                    />
                </Field>

                {!isSelf && (
                    <Field id="role" label="Peran" error={errors.role}>
                        <SelectField
                            options={[STAF, ADMIN]}
                            value={data.role === "admin" ? ADMIN : STAF}
                            onChange={(v) =>
                                setData("role", v === ADMIN ? "admin" : "staf")
                            }
                            wajib
                        />
                    </Field>
                )}
            </div>

            <Field
                id="password"
                label={edit ? "Kata Sandi Baru (opsional)" : "Kata Sandi"}
                error={errors.password}
                wajib
            >
                <div className="relative">
                    <Input
                        id="password"
                        type={lihat ? "text" : "password"}
                        autoComplete="new-password"
                        className="pr-11"
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                    />
                    <button
                        type="button"
                        onClick={() => setLihat(!lihat)}
                        aria-label={
                            lihat
                                ? "Sembunyikan kata sandi"
                                : "Tampilkan kata sandi"
                        }
                        className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground active:opacity-60"
                    >
                        {lihat ? (
                            <EyeOff className="size-4" />
                        ) : (
                            <Eye className="size-4" />
                        )}
                    </button>
                </div>
                <p className="text-xs text-muted-foreground">
                    {edit
                        ? "Kosongkan jika tidak ingin mengubah kata sandi."
                        : "Minimal 8 karakter."}
                </p>
            </Field>

            <DialogFooter>
                <Button type="button" variant="outline" onClick={onCancel}>
                    Batal
                </Button>
                <Button type="submit" disabled={processing}>
                    {processing ? "Menyimpan..." : "Simpan"}
                </Button>
            </DialogFooter>
        </form>
    );
}

export default function UserDialog({ open, onOpenChange, user = null }) {
    const saya = usePage().props.auth.user.email;
    const edit = Boolean(user);
    const isSelf = edit && user.email === saya;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>
                        {edit ? "Edit Pengguna" : "Tambah Pengguna"}
                    </DialogTitle>
                    <DialogDescription>
                        {edit
                            ? "Ubah data pengguna. Perubahan langsung berlaku."
                            : "Pengguna baru bisa langsung masuk memakai email dan kata sandi ini."}
                    </DialogDescription>
                </DialogHeader>

                <UserForm
                    user={user}
                    isSelf={isSelf}
                    onDone={() => onOpenChange(false)}
                    onCancel={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}
