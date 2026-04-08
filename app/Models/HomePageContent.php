<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class HomePageContent extends Model
{
    protected $fillable = [
        'chairman_title',
        'chairman_body',
        'chairman_image_path',
        'why_choose_badge',
        'why_choose_badge_number',
        'why_choose_kicker',
        'why_choose_heading',
        'why_choose_paragraph',
        'why_choose_image_path',
        'why_choose_features',
    ];

    protected function casts(): array
    {
        return [
            'why_choose_features' => 'array',
        ];
    }

    public static function defaultFeatures(): array
    {
        return [
            ['icon' => 'bolt', 'title' => 'Fast processing', 'description' => 'Ap ke sawalaat aur requests par jald action — bewaqt zaya kiye baghair.'],
            ['icon' => 'building', 'title' => 'Trusted team', 'description' => 'Saaf policy aur mehnat — jo bolte hain woh poora karne ki koshish.'],
            ['icon' => 'user', 'title' => 'Career guidance', 'description' => 'Study aur career ke faislon mein seedha, practical mashwara.'],
            ['icon' => 'truck', 'title' => 'On-time support', 'description' => 'Zaroorat ke waqt milna: bewaqoof delays nahi, clear timelines.'],
            ['icon' => 'currency', 'title' => 'Fair approach', 'description' => 'Maqool tareeqa — chhupay charge ya ghair zaroori add-ons nahi.'],
            ['icon' => 'phone', 'title' => '24 / 7 availability', 'description' => 'Jab bhi urgent ho, ham reachable rehne ki poori koshish karte hain.'],
        ];
    }

    public static function instance(): self
    {
        $row = static::query()->first();
        if ($row) {
            return $row;
        }

        return static::query()->create([
            'chairman_title' => 'Message from the Chairman',
            'chairman_body' => null,
            'chairman_image_path' => null,
            'why_choose_badge' => 'Why Choose Us',
            'why_choose_badge_number' => '01',
            'why_choose_kicker' => 'Why choose us',
            'why_choose_heading' => 'Aap ki taraf se hum sahi choice kyun?',
            'why_choose_paragraph' => 'Hamein kaafi arsa ho chuka hai logon ki khidmat karte hue — rozana students aur families ke saath seedhi, imaandaar guftagu. Ham aap ke saath har haalat mein khare hain; aap ko jab bhi zaroorat padegi hum on time aap ke paas hon ge.',
            'why_choose_image_path' => null,
            'why_choose_features' => self::defaultFeatures(),
        ]);
    }

    /**
     * Public URL for a file on the public disk. Uses the current request root so
     * uploaded images work when APP_URL (e.g. http://localhost) does not match the
     * browser host (e.g. http://127.0.0.1:8000) or when the app runs in a subdirectory.
     */
    protected function publicDiskUrl(?string $relativePath): ?string
    {
        if (! $relativePath) {
            return null;
        }

        $normalized = str_replace('\\', '/', $relativePath);

        if (! Storage::disk('public')->exists($normalized)) {
            return null;
        }

        if (app()->runningInConsole() && ! app()->runningUnitTests()) {
            return Storage::disk('public')->url($normalized);
        }

        return rtrim(request()->root(), '/').'/storage/'.$normalized;
    }

    public function chairmanImagePublicUrl(): string
    {
        $uploaded = $this->publicDiskUrl($this->chairman_image_path);
        if ($uploaded !== null) {
            return $uploaded;
        }

        return config('ati.chairman_image_url');
    }

    public function whyChooseImagePublicUrl(): string
    {
        $uploaded = $this->publicDiskUrl($this->why_choose_image_path);
        if ($uploaded !== null) {
            return $uploaded;
        }

        return config('ati.why_choose_us_image_url');
    }

    /**
     * @return array<string, mixed>
     */
    public function toPublicPayload(): array
    {
        return [
            'chairmanTitle' => $this->chairman_title,
            'chairmanBody' => $this->chairman_body,
            'chairmanImageUrl' => $this->chairmanImagePublicUrl(),
            'whyChooseBadge' => $this->why_choose_badge,
            'whyChooseBadgeNumber' => $this->why_choose_badge_number,
            'whyChooseKicker' => $this->why_choose_kicker,
            'whyChooseHeading' => $this->why_choose_heading,
            'whyChooseParagraph' => $this->why_choose_paragraph,
            'whyChooseImageUrl' => $this->whyChooseImagePublicUrl(),
            'whyChooseFeatures' => $this->why_choose_features ?? self::defaultFeatures(),
        ];
    }
}
