import { Link } from '@inertiajs/react';

export default function NavLink({
    active = false,
    className = '',
    children,
    ...props
}) {
    return (
        <Link
            {...props}
            className={
                'inline-flex h-full items-end border-b-2 border-transparent px-3 pb-[1.05rem] pt-2 text-sm font-semibold leading-5 tracking-wide text-gray-600 transition duration-200 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/30 focus-visible:ring-offset-2 ' +
                (active
                    ? '-mb-px border-emerald-600 text-emerald-950 focus-visible:border-emerald-700'
                    : 'hover:border-emerald-200/90 hover:text-emerald-900') +
                className
            }
        >
            {children}
        </Link>
    );
}
