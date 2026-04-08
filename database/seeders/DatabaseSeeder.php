<?php

namespace Database\Seeders;

use App\Models\City;
use App\Models\StudentCategory;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::query()->updateOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'user',
                'phone' => '03000000099',
            ],
        );

        User::query()->updateOrCreate(
            ['email' => 'admin@example.com'],
            [
                'name' => 'Admin User',
                'password' => 'password',
                'email_verified_at' => now(),
                'role' => 'admin',
            ],
        );

        foreach (['Karachi', 'Lahore', 'Islamabad'] as $cityName) {
            City::query()->firstOrCreate(['name' => $cityName]);
        }

        $userCat = StudentCategory::query()->updateOrCreate(
            ['name' => 'User'],
            ['leadership_role' => null],
        );

        StudentCategory::query()->updateOrCreate(
            ['name' => 'Sadr'],
            ['leadership_role' => 'president'],
        );

        StudentCategory::query()->updateOrCreate(
            ['name' => 'Nayb Sadr'],
            ['leadership_role' => 'vice_president'],
        );

        $keepRoles = ['User', 'Sadr', 'Nayb Sadr'];
        $removeIds = StudentCategory::query()
            ->whereNotIn('name', $keepRoles)
            ->pluck('id');

        if ($removeIds->isNotEmpty()) {
            User::query()
                ->whereIn('student_category_id', $removeIds)
                ->update(['student_category_id' => $userCat->id]);

            StudentCategory::query()->whereIn('id', $removeIds)->delete();
        }

        User::query()
            ->where('role', 'user')
            ->whereNull('student_category_id')
            ->update(['student_category_id' => $userCat->id]);

        User::query()
            ->where('email', 'test@example.com')
            ->update(['student_category_id' => $userCat->id]);

        $this->call(StudentDemoSeeder::class);
    }
}
