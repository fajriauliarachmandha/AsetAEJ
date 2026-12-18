<?php

namespace App\Http\Controllers\Staf;

use App\Http\Controllers\Controller;
use App\Support\DummyData;
use Inertia\Inertia;

class AssetController extends Controller
{
    public function index()
    {
        return Inertia::render('Staf/Assets/Index', [
            'assets' => DummyData::assets(),
            'rooms' => DummyData::rooms(),
            'categories' => DummyData::categories(),
        ]);
    }

    public function show(string $kode)
    {
        $asset = DummyData::find($kode);
        abort_if(! $asset, 404);

        return Inertia::render('Staf/Assets/Show', [
            'asset' => $asset,
        ]);
    }
}
