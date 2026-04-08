<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HomePageContent;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class AdminHomePageController extends Controller
{
    public function edit(): Response
    {
        $home = HomePageContent::instance();

        return Inertia::render('Admin/HomePage/Edit', [
            'homePage' => [
                'chairman_title' => $home->chairman_title,
                'chairman_body' => $home->chairman_body,
                'chairman_image_url' => $home->chairmanImagePublicUrl(),
                'has_chairman_upload' => (bool) $home->chairman_image_path,
                'why_choose_badge' => $home->why_choose_badge,
                'why_choose_badge_number' => $home->why_choose_badge_number,
                'why_choose_kicker' => $home->why_choose_kicker,
                'why_choose_heading' => $home->why_choose_heading,
                'why_choose_paragraph' => $home->why_choose_paragraph,
                'why_choose_image_url' => $home->whyChooseImagePublicUrl(),
                'has_why_choose_upload' => (bool) $home->why_choose_image_path,
                'why_choose_features' => $home->why_choose_features ?? HomePageContent::defaultFeatures(),
            ],
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $home = HomePageContent::instance();

        $validated = $request->validate([
            'chairman_title' => 'required|string|max:255',
            'chairman_body' => 'nullable|string|max:5000',
            'why_choose_badge' => 'required|string|max:255',
            'why_choose_badge_number' => 'required|string|max:8',
            'why_choose_kicker' => 'required|string|max:255',
            'why_choose_heading' => 'required|string|max:500',
            'why_choose_paragraph' => 'required|string|max:8000',
            'why_choose_features' => 'required|array|min:1|max:6',
            'why_choose_features.*.title' => 'required|string|max:255',
            'why_choose_features.*.description' => 'required|string|max:1000',
            'why_choose_features.*.icon' => 'required|string|in:bolt,building,user,truck,currency,phone',
            'chairman_image' => 'nullable|image|max:5120',
            'why_choose_image' => 'nullable|image|max:5120',
            'remove_chairman_image' => 'sometimes|boolean',
            'remove_why_choose_image' => 'sometimes|boolean',
        ]);

        $features = collect($validated['why_choose_features'])->map(fn (array $f) => [
            'icon' => $f['icon'],
            'title' => $f['title'],
            'description' => $f['description'],
        ])->all();

        if ($request->boolean('remove_chairman_image') && $home->chairman_image_path) {
            Storage::disk('public')->delete($home->chairman_image_path);
            $home->chairman_image_path = null;
        }

        if ($request->hasFile('chairman_image')) {
            if ($home->chairman_image_path) {
                Storage::disk('public')->delete($home->chairman_image_path);
            }
            $home->chairman_image_path = $request->file('chairman_image')->store('home-page', 'public');
        }

        if ($request->boolean('remove_why_choose_image') && $home->why_choose_image_path) {
            Storage::disk('public')->delete($home->why_choose_image_path);
            $home->why_choose_image_path = null;
        }

        if ($request->hasFile('why_choose_image')) {
            if ($home->why_choose_image_path) {
                Storage::disk('public')->delete($home->why_choose_image_path);
            }
            $home->why_choose_image_path = $request->file('why_choose_image')->store('home-page', 'public');
        }

        $home->fill([
            'chairman_title' => $validated['chairman_title'],
            'chairman_body' => $validated['chairman_body'],
            'why_choose_badge' => $validated['why_choose_badge'],
            'why_choose_badge_number' => $validated['why_choose_badge_number'],
            'why_choose_kicker' => $validated['why_choose_kicker'],
            'why_choose_heading' => $validated['why_choose_heading'],
            'why_choose_paragraph' => $validated['why_choose_paragraph'],
            'why_choose_features' => $features,
        ]);

        $home->save();

        return redirect()->back();
    }
}
