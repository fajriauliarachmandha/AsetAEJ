<?php

namespace App\Http\Controllers\Staf;

use App\Http\Controllers\Concerns\KelolaAsset;
use App\Http\Controllers\Controller;
use App\Models\Asset;
use Inertia\Inertia;

class AssetController extends Controller
{
    use KelolaAsset;   // tambah (store) dan edit (update) ada di sini

    public function index()
    {
        return Inertia::render('Staf/Assets/Index', [
            'assets' => Asset::with('serviceRecords')->orderBy('id')->get(),
            'rooms' => $this->rooms(),
            'categories' => $this->kategori(),
        ]);
    }

    public function show(string $kode)
    {
        $asset = Asset::with(['serviceRecords', 'histories'])->where('kode_aset', $kode)->first();
        abort_if(! $asset, 404);

        return Inertia::render('Staf/Assets/Show', [
            'asset' => $asset,
        ]);
    }
}
