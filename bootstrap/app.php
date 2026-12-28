<?php

use App\Http\Middleware\EnsureRole;
use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->trustProxies(at: ['127.0.0.1', '::1']);
        $middleware->web(append: [HandleInertiaRequests::class]);
        $middleware->alias([
            'role' => EnsureRole::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->respond(function (Response $response, Throwable $exception, Request $request) {
            $status = $response->getStatusCode();

            // 403 dan 404 selalu memakai halaman kita. Untuk 500 dan 503, di komputer
            // lokal tetap halaman debug Laravel supaya mudah mencari penyebab error.
            $tampilkan = in_array($status, [403, 404])
                || (in_array($status, [500, 503]) && ! app()->environment('local'));

            if (! $tampilkan) {
                return $response;
            }

            return Inertia::render('Error', [
                'status' => $status,
                'scan' => $request->is('scan/*'),
            ])->toResponse($request)->setStatusCode($status);
        });
    })->create();
