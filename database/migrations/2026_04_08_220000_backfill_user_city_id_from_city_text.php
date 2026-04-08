<?php

use App\Models\City;
use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Str;

return new class extends Migration
{
    public function up(): void
    {
        User::query()
            ->where('role', 'user')
            ->whereNull('city_id')
            ->whereNotNull('city')
            ->where('city', '!=', '')
            ->each(function (User $user) {
                $name = Str::squish((string) $user->city);
                if ($name === '') {
                    return;
                }

                $city = City::query()
                    ->whereRaw('LOWER(name) = LOWER(?)', [$name])
                    ->first();

                if (! $city) {
                    $city = City::query()->create(['name' => $name]);
                }

                $user->update([
                    'city_id' => $city->id,
                    'city' => $city->name,
                ]);
            });
    }

    public function down(): void
    {
        //
    }
};
