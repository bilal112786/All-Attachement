import AdminLayout from '@/Layouts/AdminLayout';
import { Head } from '@inertiajs/react';

const accentStyles = {
    blue: { icon: 'bg-blue-100 text-blue-600', ring: 'ring-blue-100/80' },
    emerald: { icon: 'bg-emerald-100 text-emerald-600', ring: 'ring-emerald-100/80' },
    violet: { icon: 'bg-violet-100 text-violet-600', ring: 'ring-violet-100/80' },
    rose: { icon: 'bg-rose-100 text-rose-600', ring: 'ring-rose-100/80' },
};

const icons = {
    users: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0z" />
        </svg>
    ),
    layers: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L12 17.25l-4.179-2.25m8.358 0l4.179 2.25L12 22.5l-9.75-5.25 4.179-2.25" />
        </svg>
    ),
    map: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
    ),
    image: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3A1.5 1.5 0 001.5 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008H12V8.25z" />
        </svg>
    ),
};

export default function Dashboard({ stats }) {
    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin dashboard" />
            <div className="mx-auto max-w-6xl">
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((card) => {
                        const a = accentStyles[card.accent] || accentStyles.blue;
                        return (
                            <div
                                key={card.key}
                                className={`rounded-2xl bg-white p-5 shadow-sm ring-1 ${a.ring} ring-slate-900/5`}
                            >
                                <div className={`inline-flex rounded-xl p-2.5 ${a.icon}`}>{icons[card.icon]}</div>
                                <p className="mt-4 text-sm font-medium text-slate-600">{card.label}</p>
                                <p className="mt-1 text-3xl font-semibold tabular-nums text-slate-900">{card.value}</p>
                                <p className="mt-2 text-xs leading-relaxed text-slate-500">{card.hint}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AdminLayout>
    );
}
