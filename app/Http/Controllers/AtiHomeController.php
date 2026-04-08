<?php

namespace App\Http\Controllers;

use App\Models\HomePageContent;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AtiHomeController extends Controller
{
    public function __invoke(Request $request): Response|RedirectResponse
    {
        if ($request->user()?->isAdmin()) {
            return redirect()->route('admin.dashboard');
        }

        $sliderUsers = User::query()
            ->where('role', 'user')
            ->whereHas('studentCategory', fn ($q) => $q->whereIn('leadership_role', ['president', 'vice_president']))
            ->with('studentCategory')
            ->inRandomOrder()
            ->limit(18)
            ->get()
            ->map(function (User $user) use ($request) {
                $photoUrl = null;
                if ($user->profile_photo_path) {
                    $path = str_replace('\\', '/', $user->profile_photo_path);
                    $photoUrl = rtrim($request->root(), '/').'/storage/'.$path;
                }

                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'profile_photo_url' => $photoUrl,
                    'leadership_meta' => $user->leadership_meta,
                ];
            })
            ->values()
            ->all();

        return Inertia::render('Ati/Home', [
            'homePage' => HomePageContent::instance()->toPublicPayload(),
            'sliderUsers' => $sliderUsers,
        ]);
    }
}
