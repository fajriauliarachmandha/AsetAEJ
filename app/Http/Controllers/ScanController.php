<?php

namespace App\Http\Controllers;

use App\Support\DummyData;
use Inertia\Inertia;

class ScanController extends Controller
{
    public function show(string $kode)
    {
        $asset = DummyData::find($kode);
        abort_if(! $asset, 404);

        return Inertia::render('Umum/Scan', [
            'asset' => $asset,
        ]);
    }
}
