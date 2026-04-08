<?php

use App\Http\Controllers\Admin\AdminCityController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\Admin\AdminHomePageController;
use App\Http\Controllers\Admin\AdminStudentCategoryController;
use App\Http\Controllers\Admin\AdminStudentController;
use App\Http\Controllers\AtiHomeController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\StudentDirectoryController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    if (auth()->check()) {
        return redirect()->route(
            auth()->user()->isAdmin() ? 'admin.dashboard' : 'ati.home',
        );
    }

    return redirect()->route('login');
});

Route::get('/dashboard', function () {
    if (auth()->user()?->isAdmin()) {
        return redirect()->route('admin.dashboard');
    }

    return redirect()->route('ati.home');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::get('/profile/settings', [ProfileController::class, 'settings'])->name('profile.settings');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/home', AtiHomeController::class)->name('ati.home');
    Route::get('/contact', ContactController::class)->name('contact');
    Route::get('/students', [StudentDirectoryController::class, 'index'])->name('students.index');
});

Route::middleware(['auth', 'verified', 'admin'])->prefix('admin')->name('admin.')->group(function () {
    Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
    Route::get('/home-page', [AdminHomePageController::class, 'edit'])->name('home-page.edit');
    Route::post('/home-page', [AdminHomePageController::class, 'update'])->name('home-page.update');
    Route::redirect('/students', '/admin/students/simple')->name('students.index');
    Route::get('/students/simple', [AdminStudentController::class, 'simpleIndex'])->name('students.simple');
    Route::get('/students/vip', [AdminStudentController::class, 'vipIndex'])->name('students.vip');
    Route::patch('/students/{user}', [AdminStudentController::class, 'update'])->name('students.update');

    Route::get('/student-categories', [AdminStudentCategoryController::class, 'index'])->name('student-categories.index');
    Route::post('/student-categories', [AdminStudentCategoryController::class, 'store'])->name('student-categories.store');
    Route::patch('/student-categories/{student_category}', [AdminStudentCategoryController::class, 'update'])->name('student-categories.update');
    Route::delete('/student-categories/{student_category}', [AdminStudentCategoryController::class, 'destroy'])->name('student-categories.destroy');

    Route::get('/cities', [AdminCityController::class, 'index'])->name('cities.index');
    Route::post('/cities', [AdminCityController::class, 'store'])->name('cities.store');
    Route::patch('/cities/{city}', [AdminCityController::class, 'update'])->name('cities.update');
    Route::delete('/cities/{city}', [AdminCityController::class, 'destroy'])->name('cities.destroy');
});

require __DIR__.'/auth.php';
