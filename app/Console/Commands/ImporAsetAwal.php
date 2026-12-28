<?php

namespace App\Console\Commands;

use App\Models\Asset;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

class ImporAsetAwal extends Command
{
    // Nama yang diketik di terminal
    protected $signature = 'aset:impor-awal';

    protected $description = 'Memasukkan barang dari database/data/aset-awal.json (sekali jalan)';

    public function handle()
    {
        $file = database_path('data/aset-awal.json');

        if (! file_exists($file)) {
            $this->error("File tidak ditemukan: {$file}");

            return self::FAILURE;
        }

        $barang = json_decode(file_get_contents($file), true);

        if (! is_array($barang) || count($barang) === 0) {
            $this->error('Isi file kosong atau bukan JSON yang benar.');

            return self::FAILURE;
        }

        // Kode yang sudah ada di database, supaya menjalankan ulang tidak membuat data ganda
        $kodeAda = array_flip(Asset::pluck('kode_aset')->all());

        $masuk = 0;
        $dilewati = 0;

        // Semua disimpan sebagai satu paket: kalau ada yang gagal, tidak ada yang tersimpan
        DB::transaction(function () use ($barang, &$kodeAda, &$masuk, &$dilewati) {
            foreach ($barang as $data) {
                if (isset($kodeAda[$data['kode_aset']])) {
                    $dilewati++;

                    continue;
                }

                Asset::create($data);

                $kodeAda[$data['kode_aset']] = true;
                $masuk++;
            }
        });

        $this->info("Selesai. {$masuk} barang masuk, {$dilewati} dilewati (kode sudah ada).");
        $this->info('Total barang di database sekarang: '.Asset::count());

        return self::SUCCESS;
    }
}
