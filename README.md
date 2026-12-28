# Aset AEJ: Inventory Management System

An asset inventory app for the General Affair department.

## Features

- List, add, and edit assets, with photos
- Import new assets from the Finance Excel file
- Holders for office items and vehicles, holding company and PIC for machines, with history
- Service history
- QR stickers (PDF, 12 labels per sheet) and a public scan page
- Export reports to PDF and Excel

## Tech stack

Laravel, React, Inertia, Tailwind CSS, and shadcn/ui. See `composer.json` and `package.json` for the PHP and package versions.

## Roles

| Role           | Main tasks                                                                 |
| -------------- | -------------------------------------------------------------------------- |
| Admin (SPV)    | View data, delete assets and service records, export reports, manage users |
| Staff (`staf`) | Add and edit assets, record services, print stickers                       |

Both roles can import from Finance and view the history. SSO notes are in `CATATAN-SSO.md` (written in Indonesian).

## Local setup

```bash
composer install
npm install
copy .env.example .env   # macOS/Linux: cp .env.example .env
php artisan key:generate
```

Set up the database in `.env`, then run:

```bash
php artisan migrate
php artisan storage:link
composer run dev
```

Open `http://127.0.0.1:8000`.

## Deployment

The server needs PHP, Composer, and a database. Node.js is only needed where you build the frontend. The domain must point to the **`public`** folder, not the project root.

### 1. Build the frontend

```bash
npm ci
npm run build
```

If the server has no Node.js, build on your computer and upload the `public/build` folder. Do not upload the `public/hot` file.

### 2. Configure `.env` on the server

```ini
APP_ENV=production
APP_DEBUG=false
APP_URL=https://your-app-address
DB_CONNECTION=...
DB_HOST=...
DB_DATABASE=...
DB_USERNAME=...
DB_PASSWORD=...
```

Do not upload your local `.env`, and never commit `.env` to Git.

### 3. Install

```bash
composer install --no-dev --optimize-autoloader
php artisan key:generate
php artisan migrate --force
php artisan storage:link
php artisan optimize
```

- Run `key:generate` **only once**, on the first installation.
- Never run `migrate:fresh` on the server. It deletes all data.
- The `storage` and `bootstrap/cache` folders must be writable by the server.

### 4. Move the data

- Export the local database and import it on the server.
- Copy the `storage/app/public/aset` folder (asset photos).

### 5. Create an admin account (only if the database is empty)

```bash
php artisan tinker
```

```php
App\Models\User::create([
    'name' => 'Admin Name',
    'email' => 'admin@example.com',
    'password' => 'use-a-strong-password',
    'role' => 'admin',
    'jabatan' => 'SPV General Affair',
]);
```

## Updating the app

Back up the database first, upload the latest code, then run:

```bash
composer install --no-dev --optimize-autoloader
npm ci
npm run build
php artisan migrate --force
php artisan optimize
```

## Before going live

- [ ] Change all default passwords and remove sample accounts
- [ ] Remove the `ImporAsetAwal` command and `database/data/aset-awal.json` after the data has been moved
- [ ] Print stickers **from the server address**, because the QR code uses the address you have open
- [ ] Scan one sticker with a phone
- [ ] Schedule backups for the database and the photo folder
