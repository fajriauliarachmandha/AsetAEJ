import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { Download, Upload } from "lucide-react";
import ExportDialog from "@/components/ExportDialog";
import AppLayout from "@/Layouts/AppLayout";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import Filters from "@/components/Filters";
import StatusTabs from "@/components/StatusTabs";
import AssetTable from "@/components/AssetTable";
import ImportDialog from "@/components/ImportDialog";
import usePagination from "@/lib/usePagination";
import Pagination from "@/components/Pagination";
import DeleteDialog from "@/components/DeleteDialog";
import { toast } from "@/lib/toast";
import Pengingat from "@/components/Pengingat";

export default function Index({ assets: dataAwal, rooms }) {
    const [assets, setAssets] = useState(dataAwal);
    // Setelah import, server mengirim daftar baru. Daftar di layar ikut diperbarui.
    useEffect(() => {
        setAssets(dataAwal);
    }, [dataAwal]);

    const [mengimpor, setMengimpor] = useState(false);
    const [galatImport, setGalatImport] = useState("");

    const [search, setSearch] = useState("");
    const [perHalaman, setPerHalaman] = useState(10);
    const [room, setRoom] = useState("");
    const [condition, setCondition] = useState("");
    const [tab, setTab] = useState("semua");

    const [importOpen, setImportOpen] = useState(false);
    const [exportOpen, setExportOpen] = useState(false);
    const [hapusOpen, setHapusOpen] = useState(false);
    const [hapusAsset, setHapusAsset] = useState(null);
    const [menghapus, setMenghapus] = useState(false);

    const filtered = assets.filter((asset) => {
        const keyword = search.toLowerCase();

        const cocokCari =
            asset.nama_barang.toLowerCase().includes(keyword) ||
            asset.kode_aset.toLowerCase().includes(keyword);
        const cocokRuangan = room === "" || asset.ruangan === room;
        const cocokKondisi = condition === "" || asset.kondisi === condition;
        const cocokTab = tab === "semua" || asset.status_kelengkapan === tab;

        return cocokCari && cocokRuangan && cocokKondisi && cocokTab;
    });

    const { halaman, setHalaman, totalHalaman, awal, dataHalaman } =
        usePagination(filtered, perHalaman, [
            search,
            room,
            condition,
            tab,
            perHalaman,
        ]);

    function handleImport(barangBaru) {
        router.post(
            "/admin/assets/import",
            { barang: barangBaru },
            {
                preserveScroll: true,
                onStart: () => {
                    setMengimpor(true);
                    setGalatImport("");
                },
                onFinish: () => setMengimpor(false),
                onError: (galat) => setGalatImport(Object.values(galat)[0]),
                onSuccess: () => {
                    setTab("Belum Dilengkapi");
                    setImportOpen(false);
                },
            },
        );
    }

    function handleExported(jumlah) {
        toast.success(
            "Berhasil",
            `Laporan berisi ${jumlah} barang berhasil diunduh.`,
        );
        setExportOpen(false);
    }

    function openDelete(asset) {
        setHapusAsset(asset);
        setHapusOpen(true);
    }

    function handleDelete() {
        const asset = hapusAsset;

        router.delete(`/admin/assets/${asset.kode_aset}`, {
            preserveScroll: true,
            onStart: () => setMenghapus(true),
            onFinish: () => setMenghapus(false),
            onSuccess: () => {
                setAssets((daftar) =>
                    daftar.filter((a) => a.kode_aset !== asset.kode_aset),
                );
                setHapusOpen(false);
            },
        });
    }

    return (
        <AppLayout>
            <PageHeader
                title="Inventaris Barang"
                description="Daftar seluruh barang General Affair"
            >
                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        onClick={() => setExportOpen(true)}
                    >
                        <Download className="h-4 w-4" />
                        <span>
                            Ekspor
                            <span className="hidden sm:inline"> Laporan</span>
                        </span>
                    </Button>
                    <Button onClick={() => setImportOpen(true)}>
                        <Upload className="h-4 w-4" />
                        <span>
                            Import
                            <span className="hidden sm:inline">
                                {" "}
                                dari Finance
                            </span>
                        </span>
                    </Button>
                </div>
            </PageHeader>
            <Pengingat assets={assets} basePath="/admin/assets" />

            <div className="mb-4 space-y-3">
                <StatusTabs assets={assets} tab={tab} setTab={setTab} />
                <Filters
                    rooms={rooms}
                    search={search}
                    setSearch={setSearch}
                    room={room}
                    setRoom={setRoom}
                    condition={condition}
                    setCondition={setCondition}
                />
            </div>

            <AssetTable
                assets={dataHalaman}
                basePath="/admin/assets"
                onDelete={openDelete}
            />

            <Pagination
                halaman={halaman}
                totalHalaman={totalHalaman}
                setHalaman={setHalaman}
                total={filtered.length}
                awal={awal}
                perHalaman={perHalaman}
                setPerHalaman={setPerHalaman}
            />

            <ImportDialog
                open={importOpen}
                onOpenChange={setImportOpen}
                existingCodes={assets.map((a) => a.kode_aset)}
                onImport={handleImport}
                processing={mengimpor}
                serverError={galatImport}
            />

            <ExportDialog
                open={exportOpen}
                onOpenChange={setExportOpen}
                assets={assets}
                rooms={rooms}
                onExported={handleExported}
            />

            <DeleteDialog
                open={hapusOpen}
                onOpenChange={setHapusOpen}
                asset={hapusAsset}
                onConfirm={handleDelete}
                processing={menghapus}
            />
        </AppLayout>
    );
}
