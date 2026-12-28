# Aset AEJ: Sistem Manajemen Inventaris Barang

Aplikasi inventaris barang untuk bagian General Affair.

## Fitur

- Daftar, tambah, dan edit barang beserta foto
- Import barang baru dari Excel Finance
- Pemegang barang dan kendaraan, PT dan PIC mesin, beserta riwayatnya
- Riwayat servis
- Stiker QR (PDF, 12 label per lembar) dan halaman scan tanpa login
- Ekspor laporan PDF dan Excel

## Teknologi

Laravel, React, Inertia, Tailwind CSS, dan shadcn/ui. Versi PHP dan paket mengikuti `composer.json` dan `package.json`.

## Peran

| Peran       | Tugas utama                                                                |
| ----------- | -------------------------------------------------------------------------- |
| Admin (SPV) | Melihat data, menghapus barang dan servis, ekspor laporan, kelola pengguna |
| Staf        | Tambah dan edit barang, catat servis, cetak stiker                         |

Keduanya bisa import dari Finance dan melihat riwayat. Rencana SSO ada di `CATATAN-SSO.md`.

## Menjalankan di komputer sendiri

```bash
composer install
npm install
copy .env.example .env
php artisan key:generate
```

Atur database di `.env`, lalu:

```bash
php artisan migrate
php artisan storage:link
composer run dev
```

Buka `http://127.0.0.1:8000`.

## Publish ke server

Server yang dibutuhkan: PHP, Composer, dan database. Node.js hanya perlu di tempat menjalankan build. Domain harus mengarah ke folder **`public`**, bukan folder utama proyek.

### 1. Build tampilan

```bash
npm ci
npm run build
```

Kalau server tidak punya Node.js, build di komputer sendiri lalu unggah folder `public/build`. Pastikan file `public/hot` tidak ikut terunggah.

### 2. Atur `.env` di server

```ini
APP_ENV=production
APP_DEBUG=false
APP_URL=https://alamat-aplikasi
DB_CONNECTION=...
DB_HOST=...
DB_DATABASE=...
DB_USERNAME=...
DB_PASSWORD=...
```

Jangan unggah `.env` dari komputer sendiri, dan jangan masukkan `.env` ke Git.

### 3. Pasang

```bash
composer install --no-dev --optimize-autoloader
php artisan key:generate
php artisan migrate --force
php artisan storage:link
php artisan optimize
```

- `key:generate` hanya dijalankan **sekali**, saat pemasangan pertama.
- Jangan pernah menjalankan `migrate:fresh` di server, karena semua data akan terhapus.
- Folder `storage` dan `bootstrap/cache` harus bisa ditulis oleh server.

### 4. Pindahkan data

- Salin isi database (export lalu import).
- Salin folder `storage/app/public/aset` (foto barang).

### 5. Akun admin (hanya kalau database masih kosong)

```bash
php artisan tinker
```

```php
App\Models\User::create([
    'name' => 'Nama Admin',
    'email' => 'admin@contoh.com',
    'password' => 'ganti-dengan-sandi-kuat',
    'role' => 'admin',
    'jabatan' => 'SPV General Affair',
]);
```

## Memperbarui aplikasi

Backup database dulu, unggah kode terbaru, lalu:

```bash
composer install --no-dev --optimize-autoloader
npm ci
npm run build
php artisan migrate --force
php artisan optimize
```

## Sebelum dipakai

- [ ] Ganti semua sandi bawaan atau akun contoh
- [ ] Hapus perintah `ImporAsetAwal` dan `database/data/aset-awal.json` setelah data dipindahkan
- [ ] Cetak stiker **dari alamat server**, karena isi QR mengikuti alamat yang sedang dibuka
- [ ] Scan satu stiker dari HP
- [ ] Jadwalkan backup database dan folder foto
