import { useState } from "react";
import { useForm } from "@inertiajs/react";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
    });
    const [lihat, setLihat] = useState(false);

    // pesan salah: dari email atau kata sandi
    const pesan = errors.email || errors.password;

    function handleSubmit(e) {
        e.preventDefault();
        post("/login");
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
            <div className="w-full max-w-sm">
                <div className="mb-8 text-center">
                    <img
                        src="/images/abhimata-logo.webp"
                        alt="Logo AEJ"
                        className="mx-auto h-20 w-auto"
                    />
                    <h1 className="mt-5 text-[2rem] font-bold leading-[1.1] tracking-[-0.022em]">
                        Masuk
                    </h1>
                    <p className="mt-1 text-[15px] text-muted-foreground">
                        Sistem Inventaris Barang General Affair
                    </p>
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4 rounded-2xl bg-card p-5"
                >
                    <div className="space-y-1.5">
                        <label htmlFor="email" className="text-sm font-medium">
                            Email
                        </label>
                        <Input
                            id="email"
                            type="email"
                            autoComplete="username"
                            autoFocus
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            aria-invalid={Boolean(errors.email)}
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label
                            htmlFor="password"
                            className="text-sm font-medium"
                        >
                            Kata sandi
                        </label>
                        <div className="relative">
                            <Input
                                id="password"
                                type={lihat ? "text" : "password"}
                                autoComplete="current-password"
                                className="pr-11"
                                value={data.password}
                                onChange={(e) =>
                                    setData("password", e.target.value)
                                }
                                aria-invalid={Boolean(errors.password)}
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
                    </div>

                    {pesan && (
                        <p role="alert" className="text-sm text-[#d70015]">
                            {pesan}
                        </p>
                    )}

                    <Button
                        type="submit"
                        className="h-11 w-full text-[15px]"
                        disabled={processing}
                    >
                        {processing ? "Memproses..." : "Masuk"}
                    </Button>
                </form>

                {/* SEMENTARA: hapus kotak ini kalau login sudah memakai database */}
                <div className="mt-6 rounded-xl bg-black/5 p-4 text-[13px] text-muted-foreground">
                    <p className="mb-2 font-medium text-foreground">
                        Akun contoh (sementara)
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() =>
                                setData({
                                    email: "admin@aej.test",
                                    password: "password",
                                })
                            }
                        >
                            Isi akun SPV
                        </Button>
                        <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() =>
                                setData({
                                    email: "staf@aej.test",
                                    password: "password",
                                })
                            }
                        >
                            Isi akun Staf
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
