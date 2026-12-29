<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use Inertia\Inertia;

class ScanController extends Controller
{
    public function show(string $kode)
    {
        $asset = Asset::with('serviceRecords')->where('kode_aset', $kode)->first();
        abort_if(! $asset, 404);
        // halaman ini terbuka untuk umum, jangan kirim data pemegang
        $asset->makeHidden(['pemegang', 'pt_pemegang', 'pic', 'no_polisi', 'jatuh_tempo_pajak', 'masa_stnk']);

        return Inertia::render('Umum/Scan', [
            'asset' => $asset,
        ]);
    }
}
