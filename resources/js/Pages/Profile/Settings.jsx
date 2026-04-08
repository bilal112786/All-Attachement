import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Settings({ mustVerifyEmail, status }) {
    return (
        <AuthenticatedLayout header={null}>
            <Head title="Edit profile" />

            <div className="relative pb-16 pt-6 sm:pb-20 sm:pt-8">
                <div
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]"
                    aria-hidden
                />

                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <Link
                        href={route('profile.edit')}
                        className="mb-4 inline-flex items-center text-sm font-semibold text-emerald-800 hover:text-emerald-950"
                    >
                        ← Profile
                    </Link>

                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 px-6 py-10 text-center shadow-xl shadow-emerald-950/20 sm:px-10 sm:py-12">
                        <div
                            className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl"
                            aria-hidden
                        />
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
                            Account settings
                        </p>
                        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">Edit profile</h1>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-emerald-100/90">
                            Profile malumat, password aur account delete — sab yahi ek jagah par.
                        </p>
                    </div>

                    <div className="relative z-[1] -mt-6 space-y-6">
                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8">
                            <UpdateProfileInformationForm mustVerifyEmail={mustVerifyEmail} status={status} />
                        </div>

                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8">
                            <UpdatePasswordForm />
                        </div>

                        <div className="rounded-2xl border border-rose-100 bg-rose-50/30 p-6 shadow-sm ring-1 ring-rose-100/80 sm:p-8">
                            <DeleteUserForm />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
