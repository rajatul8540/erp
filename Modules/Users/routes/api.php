<?php

use Illuminate\Support\Facades\Route;
use Modules\Users\Http\Controllers\UserController;

Route::prefix('v1')->name('v1.')->group(function (): void {
    Route::apiResource('users', UserController::class)->names('users');
});
