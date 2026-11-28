<?php

use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
})->name('home');

Route::view('/login', 'welcome')->name('login');

Route::view('/{path}', 'welcome')->where('path', '^(?!api(?:/|$)).*');
