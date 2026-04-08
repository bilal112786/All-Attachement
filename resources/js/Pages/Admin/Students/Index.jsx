import AdminLayout from '@/Layouts/AdminLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

function categoryOptionLabel(c) {
    if (!c.leadership_meta) {
        return c.name;
    }
    return `${c.name} — ${c.leadership_meta.title_ur}`;
}

function patchStudent(studentId, payload) {
    router.patch(route('admin.students.update', studentId), payload, {
        preserveScroll: true,
    });
}

const DEFAULT_SEARCH_BY = 'name';

const ADMIN_SEARCH_FIELDS = [
    { value: 'name', label: 'Name' },
    { value: 'email', label: 'Email' },
    { value: 'city', label: 'City' },
    { value: 'category', label: 'Category' },
];

function searchPlaceholder(by) {
    switch (by) {
        case 'email':
            return 'Email search…';
        case 'city':
            return 'City search…';
        case 'category':
            return 'Category search…';
        default:
            return 'Name search…';
    }
}

function initialsFromName(name) {
    if (!name || typeof name !== 'string') {
        return '?';
    }
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return '?';
    }
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function Index({ students, categories, scope, filters }) {
    const isVip = scope === 'vip';
    const listRoute = isVip ? 'admin.students.vip' : 'admin.students.simple';
    const pageTitle = isVip ? 'VIP students' : 'Simple students';
    const pageDescription = isVip
        ? 'Sadr / Nayb Sadr — students with an office category.'
        : 'User category or no category — regular members.';

    const [q, setQ] = useState(filters?.q ?? '');
    const [searchBy, setSearchBy] = useState(filters?.by ?? DEFAULT_SEARCH_BY);

    useEffect(() => {
        setQ(filters?.q ?? '');
        setSearchBy(filters?.by ?? DEFAULT_SEARCH_BY);
    }, [filters?.q, filters?.by]);

    useEffect(() => {
        const serverQ = filters?.q ?? '';
        const serverBy = filters?.by ?? DEFAULT_SEARCH_BY;
        if (q === serverQ && searchBy === serverBy) {
            return;
        }
        const id = setTimeout(() => {
            router.get(
                route(listRoute),
                {
                    q: q.trim() || undefined,
                    by: searchBy,
                },
                { preserveState: true, replace: true, only: ['students', 'filters'] },
            );
        }, 350);
        return () => clearTimeout(id);
    }, [q, searchBy, listRoute, filters?.q, filters?.by]);

    const searchQueryParam = {
        by: filters?.by ?? DEFAULT_SEARCH_BY,
    };
    if (filters?.q?.trim()) {
        searchQueryParam.q = filters.q.trim();
    }

    return (
        <AdminLayout title={pageTitle}>
            <Head title={`Admin — ${pageTitle}`} />
            <div className="mx-auto max-w-6xl">
                <p className="mb-4 text-sm text-slate-600">{pageDescription}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                    <Link
                        href={route('admin.students.simple', searchQueryParam)}
                        className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                            !isVip
                                ? 'bg-slate-900 text-white shadow-sm'
                                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        Simple students
                    </Link>
                    <Link
                        href={route('admin.students.vip', searchQueryParam)}
                        className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                            isVip
                                ? 'bg-amber-700 text-white shadow-sm'
                                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                    >
                        VIP students
                    </Link>
                </div>
                <p className="mb-3 text-xs text-slate-500">
                    City registration ke waqt student jo likhe / select ho, wahi yahan dikhe gi — admin isy
                    change nahi kar sakta.
                </p>
                <div className="mb-4 flex max-w-2xl flex-col gap-2 sm:flex-row sm:items-stretch">
                    <div className="sm:w-44">
                        <label htmlFor="student-search-by" className="sr-only">
                            Search by field
                        </label>
                        <select
                            id="student-search-by"
                            value={searchBy}
                            onChange={(e) => setSearchBy(e.target.value)}
                            className="h-full w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        >
                            {ADMIN_SEARCH_FIELDS.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="min-w-0 flex-1">
                        <label htmlFor="student-search" className="sr-only">
                            Search students
                        </label>
                        <input
                            id="student-search"
                            type="search"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder={searchPlaceholder(searchBy)}
                            autoComplete="off"
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm shadow-sm placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-6xl overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                        <tr>
                            <th className="px-4 py-3">Photo</th>
                            <th className="px-4 py-3">Name</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">Category</th>
                            <th className="px-4 py-3">City</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                        {students.data.map((s) => (
                            <tr key={s.id} className="hover:bg-slate-50/80">
                                <td className="px-4 py-3">
                                    {s.profile_photo_url ? (
                                        <img
                                            src={s.profile_photo_url}
                                            alt=""
                                            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
                                        />
                                    ) : (
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-600">
                                            {initialsFromName(s.name)}
                                        </div>
                                    )}
                                </td>
                                <td className="whitespace-nowrap px-4 py-3 font-medium text-slate-900">{s.name}</td>
                                <td className="px-4 py-3 text-slate-600">{s.email}</td>
                                <td className="px-4 py-3">
                                    <select
                                        className="w-full min-w-[10rem] rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        value={s.student_category_id ?? ''}
                                        onChange={(e) =>
                                            patchStudent(s.id, {
                                                student_category_id: e.target.value
                                                    ? parseInt(e.target.value, 10)
                                                    : null,
                                            })
                                        }
                                    >
                                        <option value="">— None —</option>
                                        {categories.map((c) => (
                                            <option key={c.id} value={c.id}>
                                                {categoryOptionLabel(c)}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                                <td className="px-4 py-3 text-slate-800">
                                    <span className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-sm ring-1 ring-slate-100">
                                        {s.city || '—'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {students.links?.length > 3 && (
                    <div className="flex flex-wrap justify-center gap-2 border-t border-slate-100 px-4 py-4">
                        {students.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url || '#'}
                                className={
                                    link.active
                                        ? 'rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white'
                                        : 'rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50'
                                }
                                preserveState
                                preserveScroll
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </AdminLayout>
    );
}
