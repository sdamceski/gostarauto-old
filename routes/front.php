<?php

use App\Http\Controllers\Frontend\IndexController as FrontendController;
use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

Route::group(['as' => 'frontend.'], function () {
        Route::get('/', [FrontendController::class, 'index'])->name('index');
        Route::get('/inventories', [FrontendController::class, 'inventories'])->name('inventories');
        Route::get('/privacy', [FrontendController::class, 'privacy'])->name('privacy');
        Route::get('/contact-us', [FrontendController::class, 'contact'])->name('contact');
});



