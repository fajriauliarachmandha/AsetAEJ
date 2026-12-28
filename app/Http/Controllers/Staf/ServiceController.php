<?php

namespace App\Http\Controllers\Staf;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use App\Models\ServiceRecord;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function store(Request $request, Asset $asset)
    {
        // asset_id terisi otomatis karena dibuat lewat relasi barangnya
        $asset->serviceRecords()->create($this->validasi($request));

        return back()->with('success', 'Riwayat servis berhasil dicatat.');
    }

    public function update(Request $request, ServiceRecord $service)
    {
        $service->update($this->validasi($request));

        return back()->with('success', 'Riwayat servis berhasil diperbarui.');
    }

    // Aturan isian form, dipakai di tambah dan edit
    private function validasi(Request $request): array
    {
        return $request->validate(
            [
                'tanggal' => ['required', 'date'],
                'keluhan' => ['required', 'string', 'max:500'],
                'teknisi' => ['required', 'string', 'max:255'],
            ],
            [
                'tanggal.required' => 'Tanggal servis wajib diisi.',
                'tanggal.date' => 'Format tanggal tidak valid.',
                'keluhan.required' => 'Keluhan atau tindakan wajib diisi.',
                'teknisi.required' => 'Teknisi atau vendor wajib diisi.',
            ]
        );
    }
}
