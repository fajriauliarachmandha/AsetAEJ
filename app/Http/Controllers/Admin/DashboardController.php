<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Support\DummyData;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $assets = collect(DummyData::assets());
        $kondisiRusak = ['Rusak ringan', 'Tidak berfungsi'];

        $stats = [
            'total' => $assets->count(),
            'belum_dilengkapi' => $assets->where('status_kelengkapan', 'Belum Dilengkapi')->count(),
            'rusak' => $assets->whereIn('kondisi', $kondisiRusak)->count(),
            'kondisi_baik' => $assets->where('kondisi', 'Baik')->count(),
        ];

        $rooms = collect(DummyData::rooms())->map(function ($room) use ($assets, $kondisiRusak) {
            $items = $assets->where('ruangan', $room);
            $baik = $items->where('kondisi', 'Baik')->count();

            return [
                'name' => $room,
                'total' => $items->count(),
                'baik' => $baik,
                'rusak' => $items->whereIn('kondisi', $kondisiRusak)->count(),
                'belum_lengkap' => $items->where('status_kelengkapan', 'Belum Dilengkapi')->count(),
                'persen_baik' => $items->count() ? round($baik / $items->count() * 100) : 100,
            ];
        });

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'rooms' => $rooms,
        ]);
    }
}
