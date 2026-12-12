<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\IndexController;

//Route::get('/', function () {
// return Inertia::render('Home');
//return inertia('Index/Index');
//});
Route::get('/', [IndexController::class, 'index'])->name('index');
Route::get('/hello', [IndexController::class, 'show'])->name('show');
