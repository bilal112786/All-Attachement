<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\StudentCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AdminStudentCategoryController extends Controller
{
    public function index(): Response
    {
        $categories = StudentCategory::query()
            ->withCount('users')
            ->orderByRaw(
                "CASE name WHEN 'User' THEN 0 WHEN 'Sadr' THEN 1 WHEN 'Nayb Sadr' THEN 2 ELSE 3 END",
            )
            ->orderBy('name')
            ->get();

        return Inertia::render('Admin/StudentCategories/Index', [
            'categories' => $categories,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $this->validatedPayload($request);

        if (in_array($validated['leadership_role'], ['president', 'vice_president'], true)) {
            StudentCategory::query()
                ->where('leadership_role', $validated['leadership_role'])
                ->update(['leadership_role' => null]);
        }

        StudentCategory::create($validated);

        return redirect()->back();
    }

    public function update(Request $request, StudentCategory $student_category): RedirectResponse
    {
        $validated = $this->validatedPayload($request);

        if (in_array($validated['leadership_role'], ['president', 'vice_president'], true)) {
            StudentCategory::query()
                ->whereKeyNot($student_category->id)
                ->where('leadership_role', $validated['leadership_role'])
                ->update(['leadership_role' => null]);
        }

        $student_category->update($validated);

        return redirect()->back();
    }

    /**
     * @return array{name: string, leadership_role: string|null}
     */
    private function validatedPayload(Request $request): array
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'leadership_role' => 'nullable|in:president,vice_president',
        ]);

        $lr = $validated['leadership_role'] ?? null;
        $validated['leadership_role'] = ($lr === '' || $lr === null) ? null : $lr;

        return $validated;
    }

    public function destroy(StudentCategory $student_category): RedirectResponse
    {
        $student_category->users()->update(['student_category_id' => null]);
        $student_category->delete();

        return redirect()->back();
    }
}
