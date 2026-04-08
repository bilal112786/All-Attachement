import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import ProfileInformationSummary from './Partials/ProfileInformationSummary';

export default function Edit() {
    return (
        <AuthenticatedLayout header={null}>
            <Head title="Profile" />

            <div className="relative pb-16 pt-6 sm:pb-20 sm:pt-8">
                <div
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]"
                    aria-hidden
                />

                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 px-6 py-10 text-center shadow-xl shadow-emerald-950/20 sm:px-10 sm:py-12">
                        <div
                            className="pointer-events-none absolute -right-24 -top-24 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl"
                            aria-hidden
                        />
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/90">
                            Your account
                        </p>
                        <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">Profile</h1>
                        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-emerald-100/90">
                            ATI member profile — summary neeche hai. Badlav ke liye <strong>Edit profile</strong> par
                            click karen (password aur delete bhi wahi milenge).
                        </p>
                    </div>

                    <div className="relative z-[1] -mt-6">
                        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8">
                            <ProfileInformationSummary />
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
