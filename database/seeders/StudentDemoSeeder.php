<?php

namespace Database\Seeders;

use App\Models\City;
use App\Models\StudentCategory;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
class StudentDemoSeeder extends Seeder
{
    public function run(): void
    {
        $cityIds = City::query()->pluck('id')->all();
        $categoryIds = StudentCategory::query()
            ->whereNull('leadership_role')
            ->pluck('id')
            ->all();

        for ($i = 1; $i <= 20; $i++) {
            $email = sprintf('student%02d@example.test', $i);
            $jpegCapable = extension_loaded('gd');
            $ext = $jpegCapable ? 'jpg' : 'svg';
            $path = sprintf('avatars/demo/student-%02d.%s', $i, $ext);
            $payload = $jpegCapable ? $this->jpegBytes($i) : $this->svgFallback($i);

            if (! Storage::disk('public')->exists($path)) {
                Storage::disk('public')->put($path, $payload);
            }

            $cityId = $cityIds !== [] ? fake()->randomElement($cityIds) : null;
            $cityRow = $cityId ? City::query()->find($cityId) : null;
            $cityName = $cityRow?->name ?? fake()->randomElement(['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad']);

            User::query()->updateOrCreate(
                ['email' => $email],
                [
                    'name' => fake()->name(),
                    'password' => 'password',
                    'email_verified_at' => now(),
                    'role' => 'user',
                    'profile_photo_path' => $path,
                    'phone' => sprintf('030110%05d', $i),
                    'city' => $cityName,
                    'city_id' => $cityId,
                    'student_category_id' => $categoryIds !== [] ? fake()->randomElement($categoryIds) : null,
                ],
            );
        }
    }

    private function jpegBytes(int $seed): string
    {
        $size = 320;
        $im = imagecreatetruecolor($size, $size);
        mt_srand($seed * 7919);
        $r1 = random_int(40, 200);
        $g1 = random_int(40, 200);
        $b1 = random_int(40, 200);
        $r2 = min(255, $r1 + random_int(20, 80));
        $g2 = min(255, $g1 + random_int(20, 80));
        $b2 = min(255, $b1 + random_int(20, 80));
        $bg = imagecolorallocate($im, $r1, $g1, $b1);
        $fg = imagecolorallocate($im, $r2, $g2, $b2);
        imagefill($im, 0, 0, $bg);
        imagefilledellipse($im, (int) ($size / 2), (int) ($size / 2), (int) ($size * 0.65), (int) ($size * 0.65), $fg);
        ob_start();
        imagejpeg($im, null, 82);
        $bytes = ob_get_clean();
        imagedestroy($im);

        return $bytes !== false ? $bytes : $this->svgFallback($seed);
    }

    private function svgFallback(int $seed): string
    {
        mt_srand($seed * 4243);
        $c1 = sprintf('#%02x%02x%02x', random_int(60, 200), random_int(60, 200), random_int(60, 200));
        $c2 = sprintf('#%02x%02x%02x', random_int(60, 200), random_int(60, 200), random_int(60, 200));

        return sprintf(
            '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320"><rect fill="%s" width="320" height="320" rx="24"/><circle cx="160" cy="160" r="90" fill="%s"/><text x="160" y="175" text-anchor="middle" font-family="system-ui,sans-serif" font-size="48" font-weight="700" fill="white">%d</text></svg>',
            $c1,
            $c2,
            $seed
        );
    }
}
