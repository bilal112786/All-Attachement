function IconBox({ children }) {
    return (
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded border-2 border-rose-400 bg-white text-gray-900">
            {children}
        </span>
    );
}

function BoltIcon() {
    return (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
    );
}

function BuildingIcon() {
    return (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5M4.5 3h15M4.5 3v18M19.5 3v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6.75H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
        </svg>
    );
}

function UserIcon() {
    return (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
    );
}

function TruckIcon() {
    return (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.404H15" />
        </svg>
    );
}

function CurrencyIcon() {
    return (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
        </svg>
    );
}

function PhoneIcon() {
    return (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
        </svg>
    );
}

const ICONS = {
    bolt: BoltIcon,
    building: BuildingIcon,
    user: UserIcon,
    truck: TruckIcon,
    currency: CurrencyIcon,
    phone: PhoneIcon,
};

export default function WhyChooseUs({
    imageUrl,
    badge,
    badgeNumber,
    kicker,
    heading,
    paragraph,
    features,
}) {
    const safeFeatures = Array.isArray(features) ? features : [];

    return (
        <section className="overflow-hidden bg-white shadow-sm">
            <div className="px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
                <div className="mb-10 flex justify-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-sm">
                        <span>{badge}</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-950 text-xs font-semibold text-white">
                            {badgeNumber}
                        </span>
                    </div>
                </div>

                <div className="grid w-full gap-10 lg:grid-cols-2 lg:gap-14 lg:items-center">
                    <div className="order-1 flex justify-center lg:justify-start">
                        <img
                            src={imageUrl}
                            alt=""
                            className="h-auto max-h-[420px] w-full max-w-md rounded-xl object-cover object-top shadow-lg ring-1 ring-gray-100"
                        />
                    </div>

                    <div className="order-2 space-y-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">{kicker}</p>
                        <h2 className="text-3xl font-bold leading-tight text-emerald-950 sm:text-4xl">{heading}</h2>
                        <p className="whitespace-pre-wrap text-base leading-relaxed text-gray-600">{paragraph}</p>

                        <div className="grid gap-6 sm:grid-cols-2">
                            {safeFeatures.map((f, idx) => {
                                const Icon = ICONS[f.icon] || BoltIcon;
                                return (
                                    <div key={`${f.title}-${idx}`} className="flex gap-4">
                                        <IconBox>
                                            <Icon />
                                        </IconBox>
                                        <div>
                                            <h3 className="font-semibold text-gray-900">{f.title}</h3>
                                            <p className="mt-1 text-sm leading-relaxed text-gray-600 whitespace-pre-wrap">
                                                {f.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
