<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\City;
use App\Models\StudentCategory;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Auth/Register');
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|lowercase|email|max:255|unique:'.User::class,
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'profile_photo' => 'required|image|max:2048',
            'phone' => ['required', 'string', 'max:32', 'unique:'.User::class],
            'city' => ['required', 'string', 'max:255'],
        ]);

        $path = $request->file('profile_photo')->store('avatars', 'public');

        $defaultCategoryName = config('ati.default_student_category_name', 'User');
        $defaultCategoryId = StudentCategory::query()
            ->where('name', $defaultCategoryName)
            ->whereNull('leadership_role')
            ->value('id');

        $cityName = Str::of((string) $request->city)->squish()->toString();
        $city = City::query()
            ->whereRaw('LOWER(name) = LOWER(?)', [$cityName])
            ->first();

        if (! $city) {
            $city = City::query()->create(['name' => $cityName]);
        }

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password,
            'role' => 'user',
            'profile_photo_path' => $path,
            'phone' => Str::of((string) $request->phone)->squish()->toString(),
            'city' => $city->name,
            'city_id' => $city->id,
            'student_category_id' => $defaultCategoryId,
        ]);

        event(new Registered($user));

        Auth::login($user);

        return redirect(route('ati.home', absolute: false));
    }
}
