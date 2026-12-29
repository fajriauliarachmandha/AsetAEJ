<?php

namespace App\Http\Controllers\Concerns;

use App\Models\Asset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

// Fungsi tambah dan edit barang, dipakai oleh controller Admin dan Staf
trait KelolaAsset
{
    protected function prefixKategori(): array
    {
        return Asset::KATEGORI;
    }

    protected function kategori(): array
    {
        return array_keys($this->prefixKategori());
    }

    // Daftar lokasi diambil dari barang di database
    protected function rooms()
    {
        return Asset::whereNotNull('ruangan')
            ->distinct()
            ->orderBy('ruangan')
            ->pluck('ruangan');
    }

    public function store(Request $request)
    {
        $data = $this->validasi($request);
        $data['kode_aset'] = $this->kodeBaru($data['kategori']);
        $data['foto'] = $this->simpanFoto($data['foto'] ?? null);

        $asset = Asset::create($data);
        $this->catatRiwayat($asset, null, null, null);

        return back()->with('success', "Barang {$data['nama_barang']} berhasil ditambahkan.");
    }

    public function update(Request $request, string $kode)
    {
        $asset = Asset::where('kode_aset', $kode)->firstOrFail();
        $data = $this->validasi($request);

        if (array_key_exists('foto', $data)) {
            $foto = $data['foto'];

            if (empty($foto)) {
                // foto dihapus oleh pengguna
                Asset::hapusFileFoto($asset->foto);
                $data['foto'] = null;
            } elseif (str_starts_with($foto, 'data:image/')) {
                // foto baru: simpan dulu, baru hapus yang lama
                $pathBaru = $this->simpanFoto($foto);
                Asset::hapusFileFoto($asset->foto);
                $data['foto'] = $pathBaru;
            } else {
                // foto tidak berubah: biarkan yang lama
                unset($data['foto']);
            }
        }

        $pemegangLama = $asset->pemegang;
        $ptLama = $asset->pt_pemegang;
        $picLama = $asset->pic;

        $asset->update($data);
        $this->catatRiwayat($asset, $pemegangLama, $ptLama, $picLama);

        return back()->with('success', "Barang {$data['nama_barang']} berhasil diperbarui.");
    }

    // Aturan isian form, dipakai di tambah dan edit
    private function validasi(Request $request): array
    {
        return $request->validate(
            [
                'nama_barang' => ['required', 'string', 'max:255'],
                'kategori' => ['required', Rule::in($this->kategori())],
                'ruangan' => ['nullable', 'string', 'max:255'],
                'tanggal_perolehan' => ['nullable', 'date'],
                'kondisi' => ['required', Rule::in(['Baik', 'Rusak ringan', 'Tidak berfungsi', 'Belum diperiksa'])],
                'status_label' => ['required', Rule::in(['Ada', 'Belum ada', 'Belum diperiksa'])],
                'catatan' => ['nullable', 'string', 'max:1000'],
                'foto' => ['nullable', 'string', 'max:4500000'],
                'interval_servis' => ['nullable', 'integer', 'min:1', 'max:60'],
                'no_polisi' => ['nullable', 'string', 'max:15'],
                'jatuh_tempo_pajak' => ['nullable', 'date'],
                'masa_stnk' => ['nullable', 'date'],
            ],
            [
                'nama_barang.required' => 'Nama barang wajib diisi.',
                'kategori.in' => 'Kategori tidak valid.',
                'tanggal_perolehan.date' => 'Format tanggal tidak valid.',
                'kondisi.in' => 'Kondisi tidak valid.',
                'status_label.in' => 'Status label tidak valid.',
            ]
        );
    }

    // Cari nomor terbesar di kategori itu, lalu tambah 1
    private function kodeBaru(string $kategori): string
    {
        $awalan = 'AEJ/'.$this->prefixKategori()[$kategori];

        $terbesar = Asset::where('kode_aset', 'like', $awalan.'%')
            ->pluck('kode_aset')
            ->map(fn ($kode) => (int) substr($kode, -4))
            ->max() ?? 0;

        return $awalan.str_pad($terbesar + 1, 4, '0', STR_PAD_LEFT);
    }

    // Ubah teks foto (data URL) menjadi file, kembalikan alamatnya
    private function simpanFoto(?string $isi): ?string
    {
        if (! $isi || ! str_starts_with($isi, 'data:image/')) {
            return null;
        }

        // bagian setelah koma adalah isi gambarnya
        $biner = base64_decode(explode(',', $isi, 2)[1] ?? '', true);
        $info = $biner ? @getimagesizefromstring($biner) : false;

        // jenis gambar dibaca dari isi file, bukan dipercaya dari kiriman browser
        $ekstensi = [
            IMAGETYPE_JPEG => 'jpg',
            IMAGETYPE_PNG => 'png',
            IMAGETYPE_WEBP => 'webp',
        ][$info[2] ?? 0] ?? null;

        if (! $ekstensi || strlen($biner) > 3 * 1024 * 1024) {
            throw ValidationException::withMessages([
                'foto' => 'Foto tidak valid atau lebih dari 3 MB.',
            ]);
        }

        $nama = 'aset/'.Str::uuid().'.'.$ekstensi;
        Storage::disk('public')->put($nama, $biner);

        return '/storage/'.$nama;
    }

    private function catatRiwayat(Asset $asset, ?string $pemegangLama, ?string $ptLama, ?string $picLama): void
    {
        $hari = now('Asia/Jakarta')->toDateString();

        if (in_array($asset->kategori, ['INVENTARIS KANTOR', 'KENDARAAN']) && $asset->pemegang !== $pemegangLama) {
            $asset->histories()->create([
                'dari' => $pemegangLama, 'ke' => $asset->pemegang, 'tanggal' => $hari,
            ]);
        }

        // mesin hanya dicatat kalau keluar dari PT yang sudah ada
        if ($asset->kategori === 'MESIN' && $ptLama && $asset->pt_pemegang !== $ptLama) {
            $asset->histories()->create([
                'dari' => $ptLama, 'ke' => $asset->pt_pemegang, 'pic' => $picLama, 'tanggal' => $hari,
            ]);
        }
    }
}
