<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use Inertia\Inertia;

class AssetController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Assets/Index', [
            'assets' => Asset::with('serviceRecords')->orderBy('id')->get(),
            'rooms' => $this->rooms(),
        ]);
    }

    public function show(string $kode)
    {
        $asset = Asset::with(['serviceRecords', 'histories'])->where('kode_aset', $kode)->first();
        abort_if(! $asset, 404);

        return Inertia::render('Admin/Assets/Show', [
            'asset' => $asset,
        ]);
    }

    public function destroy(string $kode)
    {
        $asset = Asset::where('kode_aset', $kode)->firstOrFail();
        $nama = $asset->nama_barang;

        Asset::hapusFileFoto($asset->foto);   // hapus file fotonya juga
        $asset->delete();

        return redirect('/admin/assets')
            ->with('success', "Barang {$nama} berhasil dihapus.");
    }

    // Daftar lokasi diambil dari barang di database
    private function rooms()
    {
        return Asset::whereNotNull('ruangan')
            ->distinct()
            ->orderBy('ruangan')
            ->pluck('ruangan');
    }
}
