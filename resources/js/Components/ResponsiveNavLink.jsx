import { Link } from '@inertiajs/react';

export default function ResponsiveNavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={`flex w-full items-start border-l-4 py-2.5 pe-4 ps-3 text-base font-medium transition duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-emerald-500/25 ${
                active
                    ? 'border-emerald-600 bg-emerald-50/90 text-emerald-950'
                    : 'border-transparent text-gray-600 hover:border-emerald-200 hover:bg-gray-50 hover:text-gray-900'
            } ${className}`}
        >
            {children}
        </Link>
    );
}
