import { useState } from "react";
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

export default function Index({ assets: dataAwal, rooms }) {
    const [assets, setAssets] = useState(dataAwal);

    const [search, setSearch] = useState("");
    const [perHalaman, setPerHalaman] = useState(10);
    const [room, setRoom] = useState("");
    const [condition, setCondition] = useState("");
    const [tab, setTab] = useState("semua");

    const [importOpen, setImportOpen] = useState(false);
    const [exportOpen, setExportOpen] = useState(false);
    const [pesan, setPesan] = useState("");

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
        setAssets([...barangBaru, ...assets]);
        setTab("Belum Dilengkapi");
        setPesan(
            `${barangBaru.length} barang baru berhasil diimpor dan menunggu dilengkapi staf.`,
        );
        setImportOpen(false);
    }

    function handleExported(jumlah) {
        setPesan(`Laporan berisi ${jumlah} barang berhasil diunduh.`);
        setExportOpen(false);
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
                        Ekspor Laporan
                    </Button>
                    <Button onClick={() => setImportOpen(true)}>
                        <Upload className="h-4 w-4" />
                        Import dari Finance
                    </Button>
                </div>
            </PageHeader>

            {pesan && (
                <div className="mb-4 rounded-md border border-green-200 bg-green-50 p-3 text-sm text-green-800">
                    {pesan}
                </div>
            )}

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

            <AssetTable assets={dataHalaman} basePath="/admin/assets" />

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
            />
            <ExportDialog
                open={exportOpen}
                onOpenChange={setExportOpen}
                assets={assets}
                rooms={rooms}
                onExported={handleExported}
            />
        </AppLayout>
    );
}
