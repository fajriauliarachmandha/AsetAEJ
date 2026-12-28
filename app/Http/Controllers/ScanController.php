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

        return Inertia::render('Umum/Scan', [
            'asset' => $asset,
        ]);
    }
}
