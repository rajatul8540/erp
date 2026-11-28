<?php

use Illuminate\Support\Facades\Route;
use Modules\Users\Http\Controllers\UsersPageController;

Route::get('/users', [UsersPageController::class, 'index'])->name('users.index');
