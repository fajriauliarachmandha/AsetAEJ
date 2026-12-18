<?php

namespace App\Support;

class DummyData
{
    public static function categories(): array
    {
        return ['INVENTARIS KANTOR', 'MESIN', 'PERALATAN', 'BANGUNAN', 'KENDARAAN'];
    }

    // Daftar lokasi diambil dari data barang, jadi tidak perlu ditulis manual
    public static function rooms(): array
    {
        return collect(self::assets())
            ->pluck('ruangan')
            ->filter()
            ->unique()
            ->sort()
            ->values()
            ->all();
    }

    public static function assets(): array
    {
        // urutan: kode, nama, kategori, tanggal perolehan, lokasi awal, lokasi aktual, kondisi, status label, catatan, servis
        return [
            self::asset('AEJ/B0001', 'BANGUNAN PABRIK', 'BANGUNAN', '2019-08-21', 'PT. ABHIMATA EMAS JUARA', 'PT. ABHIMATA EMAS JUARA', 'Baik', 'Ada'),
            self::asset('AEJ/V0001', 'LAPTOP LENOVO IP3 14ARE05', 'INVENTARIS KANTOR', '2021-02-24', 'R. OFFICE / SPV HRGA', 'R. OFFICE / OFFICE GA', 'Baik', 'Ada', '', [
                [
                    'id' => 1,
                    'tanggal' => '2026-01-18',
                    'keluhan' => 'Pembersihan dan penggantian thermal paste',
                    'teknisi' => 'Service Center',
                ],
            ]),
            self::asset('AEJ/V0002', 'PRINTER EPSON L3110', 'INVENTARIS KANTOR', '2021-02-24', 'R. FACTORY MANAGER', 'R. FACTORY MANAGER', 'Baik', 'Ada', '', [], '/images/aset/AEJ-V0002.jpg'),
            self::asset('AEJ/M0001', 'KOMPRESOR HIGH PRESSURE DAN LOW PRESSURE', 'MESIN', '2021-08-12', 'R. KOMPRESSOR', 'R. KOMPRESSOR', 'Baik', 'Ada'),
            self::asset('AEJ/A0001', 'TANG AMPERE KYORITSU 2056R DIGITAL CLAMP METER', 'PERALATAN', '2022-03-18', 'R. PRODUKSI', 'WORKSHOP', 'Baik', 'Ada'),
            self::asset('AEJ/K0001', 'MOBIL MITSUBISHI XPANDER ULTIMATE BLACK', 'KENDARAAN', '2022-05-19', 'GM SALES & MARKETING', 'GM SALES & MARKETING', 'Baik', 'Ada'),
            self::asset('AEJ/V0051', 'KURSI STAFF - ZACH TASK CHAIR LOW BACK BLACK', 'INVENTARIS KANTOR', '2021-12-20', 'R. OFFICE PRODUKSI', 'R. AREA PRODUKSI / RND', 'Rusak ringan', 'Ada', 'BERPINDAH'),
            self::asset('AEJ/V0149', 'KURSI KERJA SPV PURCHASING', 'INVENTARIS KANTOR', '2024-06-19', 'R. OFFICE / SPV PURCHASING', 'GUDANG GA', 'Tidak berfungsi', 'Ada', 'KURSI PATAH'),
            self::asset('AEJ/V0004', 'KURSI GM NON OPERASIONAL - CLINTON DESK CHAIR', 'INVENTARIS KANTOR', '2021-10-29', 'R. GM OPERASIONAL', 'RUANG USTADZ', 'Baik', 'Ada'),
            self::asset('AEJ/K0003', 'MOBIL DAIHATSU AYLA GREY METALLIC', 'KENDARAAN', '2023-10-23', 'GENERAL AFFAIR', 'GENERAL AFFAIR', 'Belum diperiksa', 'Belum ada', 'MOBIL SUDAH TERJUAL'),
            self::asset('AEJ/K0004', 'MOBIL HYUNDAI STARGAZER PRIME', 'KENDARAAN', '2025-04-30', 'GM OPERASIONAL', 'GM OPERASIONAL', 'Belum diperiksa', 'Belum ada', 'MOBIL DIPAKAI PAK KAMAL DI KANTOR PUSAT'),
        ];
    }

    public static function find(string $kode): ?array
    {
        return collect(self::assets())->firstWhere('kode_aset', $kode);
    }

    // Satu fungsi untuk membuat 1 barang. Aturan "lengkap" ada di sini.
    private static function asset($kode, $nama, $kategori, $tanggal, $lokasiAwal, $ruangan, $kondisi, $label, $catatan = '', $servis = [], $foto = ''): array
    {
        $lengkap = $ruangan !== ''
            && $kondisi !== 'Belum diperiksa'
            && $label !== 'Belum diperiksa';

        return [
            'kode_aset' => $kode,
            'nama_barang' => $nama,
            'kategori' => $kategori,
            'tanggal_perolehan' => $tanggal,
            'lokasi_awal' => $lokasiAwal,
            'ruangan' => $ruangan,
            'kondisi' => $kondisi,
            'status_label' => $label,
            'masa_manfaat' => '',
            'catatan' => $catatan,
            'status_kelengkapan' => $lengkap ? 'Lengkap' : 'Belum Dilengkapi',
            'riwayat_servis' => $servis,
            'foto' => $foto,
        ];
    }

    public static function users(): array
    {
        return [
            [
                'name' => 'Etgar Kurniawan',
                'email' => 'admin@aej.test',
                'password' => 'password',
                'role' => 'admin',
                'jabatan' => 'SPV General Affair',
            ],
            [
                'name' => 'Fajri Aulia R.',
                'email' => 'staf@aej.test',
                'password' => 'password',
                'role' => 'staf',
                'jabatan' => 'Staf General Affair',
            ],
        ];
    }

    // Cek email dan kata sandi. Kalau cocok, kembalikan data user (tanpa kata sandi).
    public static function attempt(string $email, string $password): ?array
    {
        $user = collect(self::users())->firstWhere('email', strtolower(trim($email)));

        if (! $user || ! hash_equals($user['password'], $password)) {
            return null;
        }

        return collect($user)->except('password')->all();
    }

    // Halaman awal sesuai role
    public static function homeFor(string $role): string
    {
        return $role === 'admin' ? '/admin/dashboard' : '/staf/assets';
    }
}
