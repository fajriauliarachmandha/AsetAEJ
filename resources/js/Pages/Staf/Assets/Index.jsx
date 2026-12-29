import { useEffect, useState } from "react";
import AppLayout from "@/Layouts/AppLayout";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import Filters from "@/components/Filters";
import StatusTabs from "@/components/StatusTabs";
import AssetTable from "@/components/AssetTable";
import FormDialog from "@/components/FormDialog";
import StickerDialog from "@/components/StickerDialog";
import usePagination from "@/lib/usePagination";
import Pagination from "@/components/Pagination";
import SelectionBar from "@/components/SelectionBar";
import { Plus, Printer, Upload } from "lucide-react";
import ImportDialog from "@/components/ImportDialog";
import Pengingat from "@/components/Pengingat";

export default function Index({ assets: dataAwal, rooms, categories }) {
    const [assets, setAssets] = useState(dataAwal);

    // Setelah import, server mengirim daftar baru. Daftar di layar ikut diperbarui.
    useEffect(() => {
        setAssets(dataAwal);
    }, [dataAwal]);

    const [errors, setErrors] = useState({});
    const [menyimpan, setMenyimpan] = useState(false);

    const [search, setSearch] = useState("");
    const [perHalaman, setPerHalaman] = useState(10);
    const [room, setRoom] = useState("");
    const [condition, setCondition] = useState("");
    const [tab, setTab] = useState("Belum Dilengkapi");

    const [dialogOpen, setDialogOpen] = useState(false);
    const [editing, setEditing] = useState(null);

    const [selectedIds, setSelectedIds] = useState([]);
    const [stickerOpen, setStickerOpen] = useState(false);

    const [importOpen, setImportOpen] = useState(false);
    const [mengimpor, setMengimpor] = useState(false);
    const [galatImport, setGalatImport] = useState("");

    const belumLengkap = assets.filter(
        (a) => a.status_kelengkapan === "Belum Dilengkapi",
    ).length;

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

    // barang yang dicentang, dipakai untuk dicetak
    const selectedAssets = assets.filter((a) =>
        selectedIds.includes(a.kode_aset),
    );

    function toggleOne(kode) {
        if (selectedIds.includes(kode)) {
            setSelectedIds(selectedIds.filter((k) => k !== kode));
        } else {
            setSelectedIds([...selectedIds, kode]);
        }
    }

    // centang / hapus centang semua barang yang sedang tampil
    function toggleAll(checked) {
        const kodeHalaman = dataHalaman.map((a) => a.kode_aset);

        if (checked) {
            setSelectedIds([...new Set([...selectedIds, ...kodeHalaman])]);
        } else {
            setSelectedIds(selectedIds.filter((k) => !kodeHalaman.includes(k)));
        }
    }

    function openCreate() {
        setEditing(null);
        setErrors({});
        setDialogOpen(true);
    }

    function openEdit(asset) {
        setEditing(asset);
        setErrors({});
        setDialogOpen(true);
    }

    function handleImport(barangBaru) {
        router.post(
            "/staf/assets/import",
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

    function handleSave(data) {
        const opsi = {
            preserveScroll: true,
            onStart: () => setMenyimpan(true),
            onFinish: () => setMenyimpan(false),
            onError: (galat) => setErrors(galat),
            onSuccess: () => {
                setDialogOpen(false);
            },
        };

        if (editing) {
            router.put(`/staf/assets/${editing.kode_aset}`, data, opsi);
        } else {
            router.post("/staf/assets", data, opsi);
        }
    }

    return (
        <AppLayout>
            <PageHeader
                title="Inventaris Barang"
                description="Lengkapi data barang dan cetak stiker QR"
            >
                <div className="flex flex-wrap gap-2">
                    <Button
                        variant="outline"
                        onClick={() => setImportOpen(true)}
                    >
                        <Upload className="h-4 w-4" />
                        <span>
                            Import
                            <span className="hidden sm:inline">
                                {" "}
                                dari Finance
                            </span>
                        </span>
                    </Button>
                    {/* tombol cetak stiker */}
                    <Button
                        variant="outline"
                        className="hidden md:inline-flex"
                        disabled={selectedIds.length === 0}
                        onClick={() => setStickerOpen(true)}
                    >
                        <Printer className="h-4 w-4" />
                        Cetak Stiker ({selectedIds.length})
                    </Button>
                    <Button onClick={openCreate}>
                        <Plus className="h-4 w-4" />
                        Tambah Barang
                    </Button>
                </div>
            </PageHeader>
            <Pengingat assets={assets} basePath="/staf/assets" />

            {belumLengkap > 0 && (
                <div className="mb-4 rounded-md border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                    Ada {belumLengkap} barang yang datanya belum dilengkapi.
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

            <AssetTable
                assets={dataHalaman}
                basePath="/staf/assets"
                onEdit={openEdit}
                selectedIds={selectedIds}
                onToggle={toggleOne}
                onToggleAll={toggleAll}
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
            {/* ruang kosong supaya pagination tidak tertutup bar aksi */}
            {selectedIds.length > 0 && <div className="h-20 md:hidden" />}

            <FormDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                asset={editing}
                rooms={rooms}
                categories={categories}
                onSave={handleSave}
                errors={errors}
                processing={menyimpan}
            />

            <StickerDialog
                open={stickerOpen}
                onOpenChange={setStickerOpen}
                assets={selectedAssets}
            />

            <ImportDialog
                open={importOpen}
                onOpenChange={setImportOpen}
                existingCodes={assets.map((a) => a.kode_aset)}
                onImport={handleImport}
                processing={mengimpor}
                serverError={galatImport}
            />

            <SelectionBar
                jumlah={selectedIds.length}
                onPrint={() => setStickerOpen(true)}
                onClear={() => setSelectedIds([])}
            />
        </AppLayout>
    );
}
