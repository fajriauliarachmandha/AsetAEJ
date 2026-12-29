<?php

namespace App\Http\Controllers;

use App\Models\Asset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class AssetImportController extends Controller
{
    public function store(Request $request)
    {
        $request->validate(
            [
                'barang' => ['required', 'array', 'min:1', 'max:1000'],
                'barang.*' => ['array'],
            ],
            [
                'barang.required' => 'Tidak ada barang untuk diimpor.',
                'barang.max' => 'Satu kali impor maksimal 1000 barang.',
            ]
        );

        $kategoriValid = array_keys(Asset::KATEGORI);

        // Kode yang sudah ada di database, diambil sekali supaya cepat
        $kodeDikirim = collect($request->barang)->pluck('kode_aset')->filter()->all();
        $kodeAda = array_flip(
            Asset::whereIn('kode_aset', $kodeDikirim)->pluck('kode_aset')->all()
        );

        $berhasil = 0;
        $dilewati = 0;

        DB::transaction(function () use ($request, $kategoriValid, &$kodeAda, &$berhasil, &$dilewati) {
            foreach ($request->barang as $baris) {
                $kode = trim((string) ($baris['kode_aset'] ?? ''));
                $nama = trim((string) ($baris['nama_barang'] ?? ''));
                $kategori = strtoupper(trim((string) ($baris['kategori'] ?? '')));

                // dilewati: data kurang, kategori tidak dikenal, atau kode sudah ada
                if ($kode === '' || $nama === '' || ! in_array($kategori, $kategoriValid) || isset($kodeAda[$kode])) {
                    $dilewati++;

                    continue;
                }

                $kodeAda[$kode] = true;   // kode dobel di dalam file ikut terlewati

                Asset::create([
                    'kode_aset' => Str::limit($kode, 100, ''),
                    'nama_barang' => Str::limit($nama, 255, ''),
                    'kategori' => $kategori,
                    'tanggal_perolehan' => $this->tanggalAtauNull($baris['tanggal_perolehan'] ?? ''),
                    'lokasi_awal' => $this->teksAtauNull($baris['lokasi_awal'] ?? '', 255),
                    'masa_manfaat' => $this->teksAtauNull($baris['masa_manfaat'] ?? '', 255),
                    'catatan' => $this->teksAtauNull($baris['catatan'] ?? '', 1000),
                    // ruangan, kondisi, status_label dibiarkan: nilai awalnya "Belum Dilengkapi"
                ]);

                $berhasil++;
            }
        });

        $pesan = "{$berhasil} barang baru berhasil diimpor dan menunggu dilengkapi.";

        if ($dilewati > 0) {
            $pesan .= " {$dilewati} baris dilewati (kode sudah ada, data kurang, atau kategori tidak dikenal).";
        }

        return back()->with('success', $pesan);
    }

    // Teks kosong jadi null, teks panjang dipotong
    private function teksAtauNull($nilai, int $maks): ?string
    {
        $teks = trim((string) $nilai);

        return $teks === '' ? null : Str::limit($teks, $maks, '');
    }

    // Hanya terima tanggal yang benar-benar ada, formatnya yyyy-mm-dd
    private function tanggalAtauNull($nilai): ?string
    {
        $teks = trim((string) $nilai);

        if (preg_match('/^(\d{4})-(\d{2})-(\d{2})$/', $teks, $m) && checkdate((int) $m[2], (int) $m[3], (int) $m[1])) {
            return $teks;
        }

        return null;
    }
}
