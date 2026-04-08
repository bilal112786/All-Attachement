<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StudentDirectoryController extends Controller
{
    public function index(Request $request): Response|RedirectResponse
    {
        if ($request->user()?->isAdmin()) {
            return redirect()->route('admin.students.simple');
        }

        $query = User::query()
            ->where('role', 'user')
            ->with(['studentCity', 'studentCategory']);

        $search = trim((string) $request->query('q', ''));
        $searchBy = (string) $request->query('by', 'name');
        $allowedBy = ['name', 'city', 'category'];
        if (! in_array($searchBy, $allowedBy, true)) {
            $searchBy = 'name';
        }

        if ($search !== '') {
            $like = '%'.$search.'%';
            match ($searchBy) {
                'city' => $query->whereCityNameMatches($search),
                'category' => $query->whereHas('studentCategory', fn ($c) => $c->where('name', 'like', $like)),
                default => $query->where('users.name', 'like', $like),
            };
        }

        $students = $query
            ->orderBy('name')
            ->paginate(24)
            ->withQueryString()
            ->through(fn (User $user) => [
                'id' => $user->id,
                'name' => $user->name,
                'profile_photo_url' => $user->profile_photo_url,
                'city' => $user->studentCity?->name ?? $user->city,
                'category' => $user->studentCategory?->name,
                'leadership_meta' => $user->leadership_meta,
            ]);

        return Inertia::render('Students/Index', [
            'students' => $students,
            'filters' => [
                'q' => $search,
                'by' => $searchBy,
            ],
        ]);
    }
}
