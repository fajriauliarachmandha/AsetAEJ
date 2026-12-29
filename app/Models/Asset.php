<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Asset extends Model
{
    use HasFactory;

    protected $fillable = [
        'kode_aset', 'nama_barang', 'kategori', 'tanggal_perolehan',
        'lokasi_awal', 'ruangan', 'kondisi', 'status_label',
        'masa_manfaat', 'catatan', 'foto', 'pemegang', 'pt_pemegang',
        'pic', 'interval_servis', 'no_polisi', 'jatuh_tempo_pajak', 'masa_stnk',
    ];

    // Kategori => huruf di kode aset, contoh AEJ/V0001
    public const KATEGORI = [
        'INVENTARIS KANTOR' => 'V',
        'MESIN' => 'M',
        'PERALATAN' => 'A',
        'BANGUNAN' => 'B',
        'KENDARAAN' => 'K',
    ];

    protected $casts = [
        'tanggal_perolehan' => 'date:Y-m-d',
        'jatuh_tempo_pajak' => 'date:Y-m-d',
        'masa_stnk' => 'date:Y-m-d',
    ];

    // Dua field ini ikut dikirim ke React, namanya sama seperti di DummyData
    protected $appends = ['status_kelengkapan', 'riwayat_servis'];

    // Relasi aslinya (service_records) disembunyikan supaya tidak dikirim dobel
    protected $hidden = ['service_records'];

    public function serviceRecords()
    {
        return $this->hasMany(ServiceRecord::class)
            ->orderByDesc('tanggal')
            ->orderByDesc('id');
    }

    public function getRiwayatServisAttribute()
    {
        return $this->serviceRecords;
    }

    public function getStatusKelengkapanAttribute()
    {
        $lengkap = ! empty($this->ruangan)
            && $this->kondisi !== 'Belum diperiksa'
            && $this->status_label !== 'Belum diperiksa';

        return $lengkap ? 'Lengkap' : 'Belum Dilengkapi';
    }

    // Hapus file foto di storage. Foto bawaan di public/images tidak disentuh.
    public static function hapusFileFoto(?string $path): void
    {
        if ($path && str_starts_with($path, '/storage/aset/')) {
            Storage::disk('public')->delete(Str::after($path, '/storage/'));
        }
    }

    // Angka ringkasan untuk dashboard (dipakai Admin dan Staf)
    public static function ringkasan(): array
    {
        $assets = self::all();
        $kondisiRusak = ['Rusak ringan', 'Tidak berfungsi'];

        $stats = [
            'total' => $assets->count(),
            'belum_dilengkapi' => $assets->where('status_kelengkapan', 'Belum Dilengkapi')->count(),
            'rusak' => $assets->whereIn('kondisi', $kondisiRusak)->count(),
            'kondisi_baik' => $assets->where('kondisi', 'Baik')->count(),
        ];

        // Per kategori: selalu 5 baris, urutannya mengikuti daftar KATEGORI
        $kategori = collect(array_keys(self::KATEGORI))->map(function ($nama) use ($assets, $kondisiRusak) {
            $items = $assets->where('kategori', $nama);

            return [
                'name' => $nama,
                'total' => $items->count(),
                'rusak' => $items->whereIn('kondisi', $kondisiRusak)->count(),
                'belum_lengkap' => $items->where('status_kelengkapan', 'Belum Dilengkapi')->count(),
            ];
        })->all();

        // Kelompokkan barang per lokasi, lalu simpan hanya lokasi yang bermasalah
        $lokasiBermasalah = $assets
            ->whereNotNull('ruangan')
            ->groupBy('ruangan')
            ->map(function ($items, $room) use ($kondisiRusak) {
                $baik = $items->where('kondisi', 'Baik')->count();
                $rusak = $items->whereIn('kondisi', $kondisiRusak)->count();
                $belumLengkap = $items->where('status_kelengkapan', 'Belum Dilengkapi')->count();

                return [
                    'name' => $room,
                    'total' => $items->count(),
                    'rusak' => $rusak,
                    'belum_lengkap' => $belumLengkap,
                    'masalah' => $rusak + $belumLengkap,
                    'persen_baik' => round($baik / $items->count() * 100),
                ];
            })
            ->filter(fn ($room) => $room['masalah'] > 0)
            ->sortBy([['masalah', 'desc'], ['name', 'asc']])   // paling bermasalah di atas
            ->values();

        return [
            'stats' => $stats,
            'kategori' => $kategori,
            'rooms' => $lokasiBermasalah->take(8)->all(),
            'jumlah_lokasi_masalah' => $lokasiBermasalah->count(),
        ];
    }

    public function histories()
    {
        return $this->hasMany(AssetHistory::class)->orderByDesc('id');
    }
}
