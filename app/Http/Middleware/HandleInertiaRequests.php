<?php

namespace App\Http\Middleware;

use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $this->serializeUserForBrowser($request),
            ],
            'ati' => [
                'nav_logo_url' => filled(config('ati.nav_logo_url')) ? config('ati.nav_logo_url') : null,
            ],
        ];
    }

    /**
     * Same host as the browser request (avoids APP_URL vs 127.0.0.1 mismatch for /storage URLs).
     *
     * @return array<string, mixed>|null
     */
    private function serializeUserForBrowser(Request $request): ?array
    {
        $user = $request->user();
        if (! $user instanceof User) {
            return null;
        }

        $data = $user->toArray();

        $path = $user->profile_photo_path;
        if (is_string($path) && $path !== '') {
            $path = str_replace('\\', '/', $path);
            $data['profile_photo_url'] = rtrim($request->root(), '/').'/storage/'.$path;
        } else {
            $data['profile_photo_url'] = null;
        }

        return $data;
    }
}
