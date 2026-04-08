import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const DEFAULT_SEARCH_BY = 'name';

const DIRECTORY_SEARCH_FIELDS = [
    { value: 'name', label: 'Name' },
    { value: 'city', label: 'City' },
    { value: 'category', label: 'Category' },
];

function directorySearchPlaceholder(by) {
    switch (by) {
        case 'city':
            return 'City search…';
        case 'category':
            return 'Category search…';
        default:
            return 'Name search…';
    }
}

function StudentCard({ student }) {
    return (
        <div className="flex flex-col overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
            <div className="aspect-square w-full bg-gray-100">
                {student.profile_photo_url ? (
                    <img
                        src={student.profile_photo_url}
                        alt=""
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">
                        No photo
                    </div>
                )}
            </div>
            <div className="p-3">
                <p className="font-semibold text-gray-900">{student.name}</p>
                {student.leadership_meta && (
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                        <span className="inline-block rounded-full bg-emerald-900 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                            {student.leadership_meta.title_ur}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-800">{student.leadership_meta.tag}</span>
                    </div>
                )}
                {student.city && (
                    <p className="text-xs text-gray-500">{student.city}</p>
                )}
                {student.category && (
                    <p className="text-xs font-medium text-indigo-600">{student.category}</p>
                )}
            </div>
        </div>
    );
}

export default function Index({ students, filters }) {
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
                route('students.index'),
                {
                    q: q.trim() || undefined,
                    by: searchBy,
                },
                { preserveState: true, replace: true, only: ['students', 'filters'] },
            );
        }, 350);
        return () => clearTimeout(id);
    }, [q, searchBy, filters?.q, filters?.by]);

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    All students
                </h2>
            }
        >
            <Head title="Students" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="mb-6 flex flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-0">
                        <Link
                            href={route('ati.home')}
                            className="text-sm font-medium text-gray-600 underline hover:text-gray-900"
                        >
                            Back to home
                        </Link>
                        <div className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-stretch">
                            <div className="sm:w-40">
                                <label htmlFor="students-directory-search-by" className="sr-only">
                                    Search by
                                </label>
                                <select
                                    id="students-directory-search-by"
                                    value={searchBy}
                                    onChange={(e) => setSearchBy(e.target.value)}
                                    className="h-full w-full rounded-md border border-gray-300 bg-white px-2 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                >
                                    {DIRECTORY_SEARCH_FIELDS.map((opt) => (
                                        <option key={opt.value} value={opt.value}>
                                            {opt.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="min-w-0 flex-1">
                                <label htmlFor="students-directory-search" className="sr-only">
                                    Search students
                                </label>
                                <input
                                    id="students-directory-search"
                                    type="search"
                                    value={q}
                                    onChange={(e) => setQ(e.target.value)}
                                    placeholder={directorySearchPlaceholder(searchBy)}
                                    autoComplete="off"
                                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm shadow-sm placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 px-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 sm:px-0">
                        {students.data.map((student) => (
                            <StudentCard key={student.id} student={student} />
                        ))}
                    </div>

                    {students.links?.length > 3 && (
                        <nav className="mt-8 flex flex-wrap justify-center gap-2 px-4 sm:px-0">
                            {students.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={
                                        link.active
                                            ? 'rounded-md bg-gray-800 px-3 py-1 text-sm text-white'
                                            : 'rounded-md border border-gray-300 px-3 py-1 text-sm text-gray-700 hover:bg-gray-50'
                                    }
                                    preserveState
                                    preserveScroll
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ))}
                        </nav>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}