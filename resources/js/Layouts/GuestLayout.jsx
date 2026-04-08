import { Link } from '@inertiajs/react';

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col items-center bg-slate-100 pt-6 sm:justify-center sm:pt-0">
            <div className="text-center">
                <Link
                    href={route('login')}
                    className="text-3xl font-bold tracking-tight text-slate-800 no-underline hover:text-slate-600"
                >
                    ATI
                </Link>
                <p className="mt-1 text-sm text-slate-500">
                    Pakistan students network
                </p>
            </div>

            <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-lg">
                {children}
            </div>
        </div>
    );
}