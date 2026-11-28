<?php

use Illuminate\Support\Facades\Route;
use Modules\Users\Http\Controllers\UsersController;

Route::get('/users', [UsersController::class, 'index'])->name('users.index');
