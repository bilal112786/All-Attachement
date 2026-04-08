import { useEffect, useMemo, useState } from 'react';

function shuffleDeck(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function initialsFromName(name) {
    if (!name || typeof name !== 'string') {
        return '?';
    }
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) {
        return '?';
    }
    if (parts.length === 1) {
        return parts[0].slice(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function StudentPhotoSlider({ users }) {
    const deck = useMemo(() => shuffleDeck(users || []), [users]);
    const [active, setActive] = useState(0);

    useEffect(() => {
        if (deck.length <= 1) {
            return undefined;
        }
        const ms = 3200 + Math.floor(Math.random() * 900);
        const id = window.setInterval(() => {
            setActive((prev) => {
                const len = deck.length;
                if (len <= 1) {
                    return 0;
                }
                if (Math.random() < 0.4) {
                    let next = prev;
                    let guard = 0;
                    while (next === prev && guard < 12) {
                        next = Math.floor(Math.random() * len);
                        guard += 1;
                    }
                    return next;
                }
                return (prev + 1) % len;
            });
        }, ms);
        return () => window.clearInterval(id);
    }, [deck, deck.length]);

    if (!deck.length) {
        return (
            <section className="border-t border-gray-200 bg-gray-50 py-10 sm:py-12">
                <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
                    <p className="text-sm font-medium text-gray-600">
                        Slider par sirf <strong className="font-semibold text-gray-800">Sadr</strong> aur{' '}
                        <strong className="font-semibold text-gray-800">Nayb Sadr</strong> wale students dikhte hain.
                        Admin se in categories assign karen.
                    </p>
                </div>
            </section>
        );
    }

    return (
        <section className="bg-white py-10 shadow-sm sm:py-12">
            <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-rose-500">Community</p>
                <h2 className="text-2xl font-bold text-emerald-950 sm:text-3xl">Sadr & Nayb Sadr</h2>
            </div>

            {/* Full viewport width (same breakout as chairman banner on Home) */}
            <div className="relative left-1/2 mt-8 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden bg-gray-100 shadow-inner ring-1 ring-gray-200/80">
                <div className="relative aspect-[16/10] max-h-[min(88vh,32rem)] w-full sm:max-h-[min(90vh,36rem)] md:aspect-[21/9] md:max-h-[min(85vh,34rem)] lg:max-h-[min(80vh,38rem)]">
                    {deck.map((user, idx) => (
                        <div
                            key={user.id}
                            className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
                                idx === active ? 'z-[1] opacity-100' : 'z-0 opacity-0'
                            }`}
                        >
                            {user.profile_photo_url ? (
                                <img
                                    src={user.profile_photo_url}
                                    alt={user.name}
                                    className="h-full w-full object-cover object-center"
                                />
                            ) : (
                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-800 via-teal-800 to-slate-900">
                                    <span className="text-5xl font-bold tracking-tight text-white/95 sm:text-6xl md:text-7xl">
                                        {initialsFromName(user.name)}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-black/65 via-black/20 to-transparent pt-24 pb-4">
                        <p className="text-center text-sm font-semibold text-white drop-shadow sm:text-base">{deck[active]?.name}</p>
                        {deck[active]?.leadership_meta && (
                            <p className="mt-1 text-center text-xs font-medium text-emerald-200 drop-shadow">
                                {deck[active].leadership_meta.title_ur} · {deck[active].leadership_meta.tag}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="mx-auto mt-6 flex max-w-6xl flex-wrap items-center justify-center gap-2 overflow-x-auto px-4 pb-1 sm:px-6 lg:px-8">
                {deck.map((user, idx) => (
                    <button
                        key={user.id}
                        type="button"
                        aria-label={`Show ${user.name}`}
                        onClick={() => setActive(idx)}
                        className={`h-2 shrink-0 rounded-full transition-all ${
                            idx === active ? 'w-8 bg-emerald-800' : 'w-2 bg-gray-300 hover:bg-gray-400'
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}
