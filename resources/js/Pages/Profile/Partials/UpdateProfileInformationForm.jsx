import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { useEffect } from 'react';

const inputClass =
    'mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500';

const saveBtnClass =
    '!rounded-xl !border-transparent !bg-emerald-700 !px-5 !py-2.5 !text-sm !font-semibold !normal-case !tracking-normal !text-white hover:!bg-emerald-800 focus:!bg-emerald-800 focus:!ring-2 focus:!ring-emerald-500 focus:!ring-offset-2 active:!bg-emerald-900';

const backBtnClass =
    'inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2';

function fieldValue(user, isStudent) {
    return {
        name: user.name ?? '',
        email: user.email ?? '',
        phone: user.phone ?? '',
        city: isStudent ? (user.city ?? '') : '',
    };
}

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;
    const isStudent = user.role === 'user';

    const { data, setData, patch, errors, processing, recentlySuccessful, reset } = useForm(
        fieldValue(user, isStudent),
    );

    useEffect(() => {
        reset(fieldValue(user, isStudent));
    }, [user.name, user.email, user.phone, user.city, user.role]);

    const submit = (e) => {
        e.preventDefault();
        patch(route('profile.update'), {
            preserveScroll: true,
        });
    };

    return (
        <section className={className}>
            <header className="flex flex-col gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-900">Profile information</h2>
                    <p className="mt-1 text-sm text-slate-600">
                        Naam, mobile, email{isStudent ? ', city' : ''} yahan update karen.
                    </p>
                </div>
                <Link href={route('profile.edit')} className={`${backBtnClass} shrink-0`}>
                    ← Profile par wapas
                </Link>
            </header>

            {user.role === 'user' && (
                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-emerald-50/40 p-5 sm:p-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                        <div className="relative mx-auto shrink-0 sm:mx-0">
                            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-emerald-400/40 to-teal-600/30 blur-sm" aria-hidden />
                            <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-slate-200 shadow-md ring-2 ring-emerald-100">
                                {user.profile_photo_url ? (
                                    <img
                                        src={user.profile_photo_url}
                                        alt=""
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-slate-100 text-sm font-medium text-slate-500">
                                        No photo
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="min-w-0 flex-1 text-center sm:text-left">
                            <p className="text-lg font-semibold text-slate-900">{user.name}</p>
                            {user.leadership_meta && (
                                <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                                    <span
                                        className="inline-flex items-center rounded-full bg-emerald-900 px-3 py-1 text-xs font-bold text-white shadow-sm"
                                        title={user.leadership_meta.title_en}
                                    >
                                        {user.leadership_meta.title_ur}
                                    </span>
                                    <span className="text-xs font-semibold text-emerald-800">
                                        {user.leadership_meta.tag}
                                    </span>
                                    <span className="text-xs text-slate-500">({user.leadership_meta.title_en})</span>
                                </div>
                            )}
                            <p className="mt-3 text-xs leading-relaxed text-slate-600">
                                Profile photo registration ke waqt set hoti hai. Change ke liye{' '}
                                <Link
                                    href={route('contact')}
                                    className="font-medium text-emerald-700 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-800"
                                >
                                    Contact
                                </Link>{' '}
                                ya admin se rabta karen.
                            </p>
                        </div>
                    </div>
                </div>
            )}

            <form onSubmit={submit} className="mt-8 space-y-6">
                <div>
                    <InputLabel htmlFor="name" value="Name" className="text-slate-700" />

                    <TextInput
                        id="name"
                        className={inputClass}
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        autoComplete="name"
                    />

                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div>
                    <InputLabel htmlFor="email" value="Email" className="text-slate-700" />

                    <TextInput
                        id="email"
                        type="email"
                        className={inputClass}
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />

                    <InputError className="mt-2" message={errors.email} />
                </div>

                <div>
                    <InputLabel
                        htmlFor="phone"
                        value={isStudent ? 'Mobile number' : 'Mobile (optional)'}
                        className="text-slate-700"
                    />

                    <TextInput
                        id="phone"
                        type="tel"
                        className={inputClass}
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        required={isStudent}
                        autoComplete="tel"
                    />

                    <InputError className="mt-2" message={errors.phone} />
                </div>

                {isStudent && (
                    <div>
                        <InputLabel htmlFor="city" value="City" className="text-slate-700" />

                        <TextInput
                            id="city"
                            className={inputClass}
                            value={data.city}
                            onChange={(e) => setData('city', e.target.value)}
                            required
                            autoComplete="address-level2"
                            placeholder="e.g. Karachi, Lahore"
                        />

                        <InputError className="mt-2" message={errors.city} />
                    </div>
                )}

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div className="rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3">
                        <p className="text-sm text-amber-950">
                            Email abhi verify nahi hai.{' '}
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-2 hover:text-emerald-950"
                            >
                                Verification link dobara bhejein
                            </Link>
                            .
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-2 text-sm font-medium text-emerald-700">
                                Naya link aap ki email par bhej diya gaya hai.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                    <PrimaryButton disabled={processing} className={saveBtnClass}>
                        Save changes
                    </PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm font-medium text-emerald-700">Saved.</p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
