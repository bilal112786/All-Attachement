<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\City;
use App\Models\StudentCategory;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminDashboardController extends Controller
{
    public function __invoke(Request $request): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                [
                    'key' => 'students',
                    'label' => 'Students',
                    'value' => User::query()->where('role', 'user')->count(),
                    'hint' => 'Total students on the network',
                    'icon' => 'users',
                    'accent' => 'blue',
                ],
                [
                    'key' => 'categories',
                    'label' => 'Student categories',
                    'value' => StudentCategory::query()->count(),
                    'hint' => 'Category options for students',
                    'icon' => 'layers',
                    'accent' => 'emerald',
                ],
                [
                    'key' => 'cities',
                    'label' => 'Cities',
                    'value' => City::query()->count(),
                    'hint' => 'Cities in the directory',
                    'icon' => 'map',
                    'accent' => 'violet',
                ],
                [
                    'key' => 'profiles',
                    'label' => 'With photo',
                    'value' => User::query()
                        ->where('role', 'user')
                        ->whereNotNull('profile_photo_path')
                        ->count(),
                    'hint' => 'Students with profile photos',
                    'icon' => 'image',
                    'accent' => 'rose',
                ],
            ],
        ]);
    }
}
