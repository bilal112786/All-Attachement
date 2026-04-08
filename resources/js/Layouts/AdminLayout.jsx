import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const nav = [
    {
        name: 'Home page',
        href: 'admin.home-page.edit',
        icon: (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
                />
            </svg>
        ),
    },
    {
        name: 'Dashboard',
        href: 'admin.dashboard',
        icon: (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
        ),
    },
    {
        type: 'group',
        name: 'Students',
        icon: (
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
            </svg>
        ),
        children: [
            { name: 'Simple students', href: 'admin.students.simple' },
            { name: 'VIP students', href: 'admin.students.vip' },
            { name: 'Student categories', href: 'admin.student-categories.index' },
            { name: 'Cities', href: 'admin.cities.index' },
        ],
    },
];

/** @param {string} routeName */
function pathForRoute(routeName) {
    const raw = route(routeName);
    try {
        return new URL(raw, typeof window !== 'undefined' ? window.location.origin : 'http://localhost').pathname;
    } catch {
        const s = String(raw).split('?')[0];
        return s.startsWith('/') ? s : `/${s}`;
    }
}

function isNavRouteActive(pathname, routeName) {
    const path = pathForRoute(routeName);
    if (routeName === 'admin.students.simple' || routeName === 'admin.students.vip') {
        return pathname === path;
    }
    if (routeName === 'admin.home-page.edit') {
        return pathname.startsWith('/admin/home-page');
    }
    return pathname === path || pathname.startsWith(`${path}/`);
}

function NavLinkItem({ item, nested = false }) {
    const page = usePage();
    const href = route(item.href);
    const pathname = page.url.split('?')[0];
    const active = isNavRouteActive(pathname, item.href);

    return (
        <Link
            href={href}
            className={`group flex items-center gap-3 rounded-xl py-2.5 text-sm font-medium transition ${
                nested ? 'pl-11 pr-3' : 'px-3'
            } ${
                active
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
        >
            {!nested && (
                <span className={active ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}>{item.icon}</span>
            )}
            {item.name}
        </Link>
    );
}

function NavGroupItem({ item }) {
    const page = usePage();
    const pathname = page.url.split('?')[0];
    const childActive = item.children.some((c) => isNavRouteActive(pathname, c.href));
    const [open, setOpen] = useState(childActive);

    useEffect(() => {
        if (childActive) {
            setOpen(true);
        }
    }, [childActive]);

    return (
        <div className="space-y-0.5">
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                    childActive
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
            >
                <span className={childActive ? 'text-emerald-700' : 'text-slate-400'}>{item.icon}</span>
                <span className="min-w-0 flex-1">{item.name}</span>
                <svg
                    className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    aria-hidden
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {open ? (
                <div className="ml-2 space-y-0.5 border-l-2 border-slate-200 py-0.5 pl-3">
                    {item.children.map((child) => (
                        <NavLinkItem key={child.href} item={{ ...child, icon: item.icon }} nested />
                    ))}
                </div>
            ) : null}
        </div>
    );
}

export default function AdminLayout({ title, children }) {
    const page = usePage();
    const { auth } = page.props;
    const navLogoUrl = page.props.ati?.nav_logo_url;
    const initials = auth.user?.name
        ?.split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

    return (
        <div className="min-h-screen bg-slate-100">
            <div className="flex min-h-screen">
                <aside className="hidden w-56 flex-shrink-0 flex-col border-r border-slate-200 bg-white md:flex">
                    <div className="flex h-16 items-center border-b border-slate-100 px-4">
                        <Link
                            href={route('admin.dashboard')}
                            className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 no-underline"
                        >
                            {navLogoUrl ? (
                                <img
                                    src={navLogoUrl}
                                    alt=""
                                    className="h-9 w-9 shrink-0 rounded-lg object-contain"
                                />
                            ) : null}
                            <span>ATI Admin</span>
                        </Link>
                    </div>
                    <nav className="flex flex-1 flex-col gap-1 p-3">
                        {nav.map((item) =>
                            item.type === 'group' ? (
                                <NavGroupItem key={item.name} item={item} />
                            ) : (
                                <NavLinkItem key={item.href} item={item} />
                            ),
                        )}
                    </nav>
                    <div className="border-t border-slate-100 p-3">
                        <Link
                            href={route('ati.home')}
                            className="mb-2 block rounded-xl px-3 py-2 text-sm font-medium text-slate-500 no-underline hover:bg-slate-50 hover:text-slate-800"
                        >
                            ← Member home
                        </Link>
                        <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-xs font-semibold text-white">
                                {initials || '?'}
                            </div>
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-slate-900">{auth.user?.name}</p>
                                <p className="truncate text-xs text-slate-500">{auth.user?.email}</p>
                            </div>
                        </div>
                    </div>
                </aside>

                <div className="flex min-w-0 flex-1 flex-col">
                    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur md:hidden">
                        <span className="flex items-center gap-2 font-semibold text-slate-900">
                            {navLogoUrl ? (
                                <img src={navLogoUrl} alt="" className="h-8 w-8 shrink-0 rounded-md object-contain" />
                            ) : null}
                            ATI Admin
                        </span>
                        <div className="flex gap-2 overflow-x-auto pb-1">
                            {nav.flatMap((item) =>
                                item.type === 'group'
                                    ? item.children.map((child) => (
                                          <Link
                                              key={child.href}
                                              href={route(child.href)}
                                              className="whitespace-nowrap rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 no-underline"
                                          >
                                              {child.name}
                                          </Link>
                                      ))
                                    : [
                                          <Link
                                              key={item.href}
                                              href={route(item.href)}
                                              className="whitespace-nowrap rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 no-underline"
                                          >
                                              {item.name}
                                          </Link>,
                                      ],
                            )}
                        </div>
                    </header>

                    <main className="flex-1">
                        <div className="border-b border-slate-200 bg-white px-4 py-5 sm:px-6">
                            <div className="mx-auto max-w-6xl">
                                <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-medium text-slate-600">
                                    ATI — Pakistan students network
                                </div>
                                <div className="mt-2 h-0.5 w-48 max-w-full rounded-full bg-gradient-to-r from-rose-400 via-amber-400 to-teal-500" />
                                {title && (
                                    <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
                                )}
                            </div>
                        </div>
                        <div className="px-4 py-6 sm:px-6">{children}</div>
                    </main>
                </div>
            </div>
        </div>
    );
}
