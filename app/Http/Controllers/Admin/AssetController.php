<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\DummyData;
use Inertia\Inertia;

class AssetController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Assets/Index', [
            'assets' => DummyData::assets(),
            'rooms' => DummyData::rooms(),
        ]);
    }

    public function show(string $kode)
    {
        $asset = DummyData::find($kode);
        abort_if(! $asset, 404);

        return Inertia::render('Admin/Assets/Show', [
            'asset' => $asset,
        ]);
    }
}
