<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ServiceRecord;

class ServiceController extends Controller
{
    public function destroy(ServiceRecord $service)
    {
        $service->delete();

        return back()->with('success', 'Riwayat servis berhasil dihapus.');
    }
}
