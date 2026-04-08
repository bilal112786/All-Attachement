<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\City;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminCityController extends Controller
{
    public function index(): Response
    {
        $cities = City::query()
            ->withCount('users')
            ->orderBy('name')
            ->get();

        return Inertia::render('Admin/Cities/Index', [
            'cities' => $cities,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        City::create($request->only('name'));

        return redirect()->back();
    }

    public function update(Request $request, City $city): RedirectResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $city->update($request->only('name'));

        return redirect()->back();
    }

    public function destroy(City $city): RedirectResponse
    {
        $city->users()->update(['city_id' => null]);
        $city->delete();

        return redirect()->back();
    }
}
