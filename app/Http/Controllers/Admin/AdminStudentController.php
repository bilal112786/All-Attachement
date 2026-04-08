<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\StudentCategory;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminStudentController extends Controller
{
    public function simpleIndex(Request $request): Response
    {
        return $this->renderStudentList($request, 'simple');
    }

    public function vipIndex(Request $request): Response
    {
        return $this->renderStudentList($request, 'vip');
    }

    private function renderStudentList(Request $request, string $scope): Response
    {
        $query = User::query()
            ->where('role', 'user')
            ->with(['studentCity', 'studentCategory']);

        if ($scope === 'vip') {
            $query->whereHas('studentCategory', fn ($q) => $q->whereNotNull('leadership_role'));
        } else {
            $query->where(function ($q) {
                $q->whereNull('student_category_id')
                    ->orWhereHas('studentCategory', fn ($q2) => $q2->whereNull('leadership_role'));
            });
        }

        $search = trim((string) $request->query('q', ''));
        $searchBy = (string) $request->query('by', 'name');
        $allowedBy = ['name', 'email', 'city', 'category'];
        if (! in_array($searchBy, $allowedBy, true)) {
            $searchBy = 'name';
        }

        if ($search !== '') {
            $like = '%'.$search.'%';
            match ($searchBy) {
                'email' => $query->where('users.email', 'like', $like),
                'city' => $query->whereCityNameMatches($search),
                'category' => $query->whereHas('studentCategory', fn ($c) => $c->where('name', 'like', $like)),
                default => $query->where('users.name', 'like', $like),
            };
        }

        $students = $query
            ->orderBy('name')
            ->paginate(20)
            ->withQueryString()
            ->through(fn (User $user) => $this->studentRow($user, $request));

        return Inertia::render('Admin/Students/Index', [
            'students' => $students,
            'scope' => $scope,
            'categories' => StudentCategory::orderedForSelect()->get(['id', 'name', 'leadership_role']),
            'filters' => [
                'q' => $search,
                'by' => $searchBy,
            ],
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function studentRow(User $user, Request $request): array
    {
        $photoUrl = $this->publicProfilePhotoUrl($user, $request);

        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'profile_photo_url' => $photoUrl,
            'city' => $user->studentCity?->name ?? $user->city,
            'student_category_id' => $user->student_category_id,
            'city_id' => $user->city_id,
            'category_name' => $user->studentCategory?->name,
            'leadership_meta' => $user->leadership_meta,
        ];
    }

    /**
     * Same host as the browser (avoids APP_URL vs 127.0.0.1 mismatch).
     */
    private function publicProfilePhotoUrl(User $user, Request $request): ?string
    {
        $path = $user->profile_photo_path;
        if (! is_string($path) || $path === '') {
            return null;
        }

        $path = str_replace('\\', '/', $path);

        return rtrim($request->root(), '/').'/storage/'.$path;
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        if ($user->role !== 'user') {
            abort(404);
        }

        $data = $request->validate([
            'student_category_id' => 'nullable|exists:student_categories,id',
        ]);

        $user->update($data);

        return redirect()->back();
    }
}
