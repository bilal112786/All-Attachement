import { Link, usePage } from '@inertiajs/react';

export default function ProfileInformationSummary() {
    const user = usePage().props.auth.user;
    const isStudent = user.role === 'user';

    return (
        <section>
            <header className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">Profile information</h2>
                    <p className="mt-1 text-sm text-slate-600">
                        Apni malumat dekhein. Badalne ke liye <strong>Edit profile</strong> par jayein — wahan
                        password aur account delete bhi milenge.
                    </p>
                </div>
                <Link
                    href={route('profile.settings')}
                    className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/10 transition hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
                >
                    Edit profile
                </Link>
            </header>

            {user.role === 'user' && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-emerald-50/40 p-5 sm:p-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="relative mx-auto shrink-0 sm:mx-0">
                            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-emerald-400/40 to-teal-600/30 blur-sm" aria-hidden />
                            <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-slate-200 shadow-md ring-2 ring-emerald-100">
                                {user.profile_photo_url ? (
                                    <img
                                        src={user.profile_photo_url}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-slate-100 text-sm font-medium text-slate-500">
                                        No photo
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="min-w-0 flex-1 text-center sm:text-left">
                            <p className="text-lg font-semibold text-slate-900">{user.name}</p>
                            {user.leadership_meta && (
                                <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                    <span
                                        className="inline-flex items-center rounded-full bg-emerald-900 px-3 py-1 text-xs font-bold text-white shadow-sm"
                                        title={user.leadership_meta.title_en}
                                    >
                                        {user.leadership_meta.title_ur}
                                    </span>
                                    <span className="text-xs font-semibold text-emerald-800">
                                        {user.leadership_meta.tag}
                                    </span>
                                    <span className="text-xs text-slate-500">({user.leadership_meta.title_en})</span>
                                </div>
                            )}
                            <p className="mt-3 text-xs leading-relaxed text-slate-600">
                                Profile photo registration ke waqt set hoti hai. Change ke liye{' '}
                                <Link
                                    href={route('contact')}
                                    className="font-medium text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
                                >
                                    Contact
                                </Link>{' '}
                                ya admin se rabta karen.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <dl className="mt-8 divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white/80">
                <div className="grid gap-1 px-4 py-4 sm:grid-cols-3 sm:gap-4 sm:px-5">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Name</dt>
                    <dd className="text-sm font-medium text-slate-900 sm:col-span-2">{user.name}</dd>
                </div>
                <div className="grid gap-1 px-4 py-4 sm:grid-cols-3 sm:gap-4 sm:px-5">
                    <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</dt>
                    <dd className="break-all text-sm font-medium text-slate-900 sm:col-span-2">{user.email}</dd>
                </div>
                {(isStudent || user.phone) && (
                    <div className="grid gap-1 px-4 py-4 sm:grid-cols-3 sm:gap-4 sm:px-5">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">Mobile</dt>
                        <dd className="text-sm font-medium text-slate-900 sm:col-span-2">{user.phone || '—'}</dd>
                    </div>
                )}
                {isStudent && (
                    <div className="grid gap-1 px-4 py-4 sm:grid-cols-3 sm:gap-4 sm:px-5">
                        <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">City</dt>
                        <dd className="text-sm font-medium text-slate-900 sm:col-span-2">{user.city || '—'}</dd>
                    </div>
                )}
            </dl>
        </section>
    );
}
