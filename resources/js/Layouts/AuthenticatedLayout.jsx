import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const page = usePage();
    const user = page.props.auth.user;
    const isAdmin = user.role === 'admin';
    const navLogoUrl = page.props.ati?.nav_logo_url;

    const [showingNavigationDropdown, setShowingNavigationDropdown] =
        useState(false);

    const userInitial =
        user?.name?.trim()?.charAt(0)?.toUpperCase() ?? '?';

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="sticky top-0 z-50 border-b border-gray-200/90 bg-white/95 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/80">
                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-stretch justify-between gap-4 sm:h-[4.25rem]">
                        <div className="flex min-w-0 flex-1 items-stretch gap-2 sm:gap-8">
                            <div className="flex shrink-0 items-center">
                                <Link
                                    href={isAdmin ? route('admin.dashboard') : route('ati.home')}
                                    className="group flex min-w-0 items-center gap-3 rounded-lg text-lg font-bold tracking-tight text-emerald-950 no-underline ring-emerald-500/0 transition hover:text-emerald-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/35 focus-visible:ring-offset-2"
                                >
                                    {navLogoUrl ? (
                                        <img
                                            src={navLogoUrl}
                                            alt=""
                                            className="h-9 w-9 shrink-0 rounded-xl object-contain shadow-sm ring-1 ring-gray-200/80 transition group-hover:ring-emerald-200 sm:h-10 sm:w-10"
                                        />
                                    ) : (
                                        <span
                                            aria-hidden
                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-800 text-xs font-bold text-white shadow-sm ring-1 ring-emerald-900/20 sm:h-10 sm:text-sm"
                                        >
                                            ATI
                                        </span>
                                    )}
                                    {navLogoUrl ? (
                                        <span className="truncate">ATI</span>
                                    ) : null}
                                </Link>
                            </div>

                            {!isAdmin && (
                                <div className="hidden h-full items-stretch gap-0.5 sm:ms-2 sm:flex md:ms-4">
                                    <NavLink
                                        href={route('ati.home')}
                                        active={route().current('ati.home')}
                                    >
                                        Home
                                    </NavLink>
                                    <NavLink
                                        href={route('contact')}
                                        active={route().current('contact')}
                                    >
                                        Contact us
                                    </NavLink>
                                </div>
                            )}
                        </div>

                        <div className="hidden shrink-0 items-center sm:flex">
                            <div className="relative">
                                <Dropdown>
                                    <Dropdown.Trigger>
                                        <span className="inline-flex rounded-full">
                                            <button
                                                type="button"
                                                className="inline-flex max-w-[14rem] items-center gap-2 rounded-full border border-gray-200 bg-gray-50/90 py-1.5 pe-2.5 ps-1.5 text-sm font-semibold text-gray-800 shadow-sm transition duration-200 hover:border-gray-300 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/35 focus-visible:ring-offset-2 md:max-w-xs"
                                            >
                                                <span
                                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-900"
                                                    aria-hidden
                                                >
                                                    {userInitial}
                                                </span>
                                                <span className="truncate">
                                                    {user.name}
                                                </span>
                                                <svg
                                                    className="h-4 w-4 shrink-0 text-gray-500"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 20 20"
                                                    fill="currentColor"
                                                    aria-hidden
                                                >
                                                    <path
                                                        fillRule="evenodd"
                                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                        clipRule="evenodd"
                                                    />
                                                </svg>
                                            </button>
                                        </span>
                                    </Dropdown.Trigger>

                                    <Dropdown.Content contentClasses="py-1.5 bg-white shadow-lg">
                                        <Dropdown.Link
                                            href={route('profile.edit')}
                                            className="hover:bg-emerald-50 hover:text-emerald-950"
                                        >
                                            Profile
                                        </Dropdown.Link>
                                        <Dropdown.Link
                                            href={route('logout')}
                                            method="post"
                                            as="button"
                                            className="hover:bg-rose-50 hover:text-rose-900"
                                        >
                                            Log Out
                                        </Dropdown.Link>
                                    </Dropdown.Content>
                                </Dropdown>
                            </div>
                        </div>

                        <div className="-me-2 flex items-center self-center sm:hidden">
                            <button
                                type="button"
                                aria-expanded={showingNavigationDropdown}
                                aria-label="Toggle navigation menu"
                                onClick={() =>
                                    setShowingNavigationDropdown(
                                        (previousState) => !previousState,
                                    )
                                }
                                className="inline-flex items-center justify-center rounded-lg p-2 text-gray-500 transition duration-200 ease-out hover:bg-emerald-50 hover:text-emerald-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/35"
                            >
                                <svg
                                    className="h-6 w-6"
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        className={
                                            !showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M4 6h16M4 12h16M4 18h16"
                                    />
                                    <path
                                        className={
                                            showingNavigationDropdown
                                                ? 'inline-flex'
                                                : 'hidden'
                                        }
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <div
                    className={
                        (showingNavigationDropdown ? 'block' : 'hidden') +
                        ' border-t border-gray-100 bg-white sm:hidden'
                    }
                >
                    {!isAdmin && (
                        <div className="space-y-0.5 px-2 pb-3 pt-3">
                            <ResponsiveNavLink
                                href={route('ati.home')}
                                active={route().current('ati.home')}
                            >
                                Home
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                href={route('contact')}
                                active={route().current('contact')}
                            >
                                Contact us
                            </ResponsiveNavLink>
                        </div>
                    )}

                    <div className="border-t border-gray-200 pb-2 pt-4">
                        <div className="flex items-center gap-3 px-4">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-900">
                                {userInitial}
                            </span>
                            <div className="min-w-0">
                                <div className="text-base font-semibold text-gray-900">
                                    {user.name}
                                </div>
                                <div className="truncate text-sm text-gray-500">
                                    {user.email}
                                </div>
                            </div>
                        </div>

                        <div className="mt-3 space-y-0.5 px-2">
                            <ResponsiveNavLink href={route('profile.edit')}>
                                Profile
                            </ResponsiveNavLink>
                            <ResponsiveNavLink
                                method="post"
                                href={route('logout')}
                                as="button"
                            >
                                Log Out
                            </ResponsiveNavLink>
                        </div>
                    </div>
                </div>
            </nav>

            {header && (
                <header className="bg-white shadow">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )}

            <main>{children}</main>
        </div>
    );
}