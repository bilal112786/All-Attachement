import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

const CONTACT = {
    phone: '03316551524',
    phoneDisplay: '0331 6551524',
    email: 'bsit2021.e.725@gmail.com',
};

function IconPhone({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
            />
        </svg>
    );
}

function IconMail({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
            />
        </svg>
    );
}

function IconClock({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );
}

function ContactCard({ icon: Icon, label, children }) {
    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 transition duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-200/60">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100 transition group-hover:bg-emerald-100">
                <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</h3>
            <div className="mt-2 text-base font-semibold text-slate-900">{children}</div>
        </div>
    );
}

export default function Contact() {
    return (
        <AuthenticatedLayout header={null}>
            <Head title="Contact us" />

            <div className="relative pb-16 pt-6 sm:pb-20 sm:pt-8">
                <div
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.12),transparent)]"
                    aria-hidden
                />

                <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 px-6 py-12 text-center shadow-xl shadow-emerald-950/20 sm:px-10 sm:py-16">
                        <div
                            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-400/10 blur-3xl"
                            aria-hidden
                        />
                        <div
                            className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-teal-400/10 blur-3xl"
                            aria-hidden
                        />
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300/90">ATI Support</p>
                        <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                            Contact us
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
                            ATI — Pakistan students network. Hum student community ke liye yahan maujood hain. Neeche diye
                            gaye channels se seedha rabta kar sakte hain.
                        </p>
                    </div>

                    <div className="relative z-[1] -mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                        <ContactCard icon={IconPhone} label="Phone">
                            <a
                                href={`tel:${CONTACT.phone}`}
                                className="inline-flex items-center gap-1 text-emerald-700 underline decoration-emerald-300 underline-offset-2 transition hover:text-emerald-800"
                            >
                                {CONTACT.phoneDisplay}
                            </a>
                            <p className="mt-2 text-xs text-slate-500">Call ya WhatsApp</p>
                        </ContactCard>

                        <ContactCard icon={IconMail} label="Email">
                            <a
                                href={`mailto:${CONTACT.email}`}
                                className="break-all text-left text-sm text-emerald-700 underline decoration-emerald-300 underline-offset-2 transition hover:text-emerald-800 sm:text-base"
                            >
                                {CONTACT.email}
                            </a>
                            <p className="mt-2 text-xs text-slate-500">24–48 ghanton mein jawab</p>
                        </ContactCard>

                        <ContactCard icon={IconClock} label="Office hours">
                            <span className="block text-left text-sm font-semibold leading-snug text-slate-800">
                                Monday – Friday
                                <br />
                                <span className="font-medium text-slate-600">9:00 – 17:00 (PKT)</span>
                            </span>
                        </ContactCard>
                    </div>

                    <div className="mt-10 rounded-2xl border border-slate-200/80 bg-white/80 px-6 py-8 shadow-sm backdrop-blur-sm sm:px-10">
                        <h2 className="text-center text-lg font-semibold text-slate-800">Jald rabta</h2>
                        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-slate-600">
                            Apna sawal short likhen: subject line mein “ATI Student” zaroor likhein taake team asani se pehchan
                            sakay.
                        </p>
                        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                            <a
                                href={`mailto:${CONTACT.email}?subject=ATI%20Student%20—%20Contact`}
                                className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-800 sm:w-auto"
                            >
                                Email bhejein
                            </a>
                            <a
                                href={`https://wa.me/92${CONTACT.phone.replace(/^0/, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-emerald-200 hover:bg-emerald-50/50 sm:w-auto"
                            >
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
