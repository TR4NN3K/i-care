<?php

use Inertia\Inertia;
use Laravel\Fortify\Features;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\BlotterController;
use App\Http\Controllers\CertificateController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PrintController;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::get('users', [UserController::class, 'index']);
    Route::post('users/store', [UserController::class, 'store']);
    Route::post('users/{user}/update', [UserController::class, 'update'])->name('users.update');
    Route::post('users/{user}/delete', [UserController::class, 'destroy'])->name('users.destroy');

    Route::get('blotters', [BlotterController::class, 'index']);
    Route::post('blotters/store', [BlotterController::class, 'store']);
    Route::post('/blotters/{blotter}/status', [BlotterController::class, 'updateStatus'])
        ->name('blotters.updateStatus');

    Route::get('certificates', [CertificateController::class, 'index']);
    Route::post('certificates/store', [CertificateController::class, 'store']);
    Route::post('certificates/{certificate}/updateStatus', [CertificateController::class, 'updateStatus'])
        ->name('certificates.updateStatus');
    Route::post('certificates/{certificate}/reject', [CertificateController::class, 'reject'])
        ->name('certificates.reject');

    Route::get('certificates/first-time-job-seeker', [PrintController::class, 'firstTimeJobSeeker'])->name('certificates.first-time-job-seeker');
    Route::get('certificates/barangay-clearance', [PrintController::class, 'barangayClearance'])->name('certificates.barangay-clearance');
    Route::get('certificates/indigency', [PrintController::class, 'indigency'])->name('certificates.indigency');
});

require __DIR__ . '/settings.php';
