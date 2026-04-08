import AdminLayout from '@/Layouts/AdminLayout';
import InputError from '@/Components/InputError';
import { Head, useForm } from '@inertiajs/react';

const ICON_OPTIONS = [
    { value: 'bolt', label: 'Fast / bolt' },
    { value: 'building', label: 'Building / org' },
    { value: 'user', label: 'Person' },
    { value: 'truck', label: 'Truck / delivery' },
    { value: 'currency', label: 'Money / fair' },
    { value: 'phone', label: 'Phone / support' },
];

export default function Edit({ homePage }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        chairman_title: homePage.chairman_title,
        chairman_body: homePage.chairman_body || '',
        why_choose_badge: homePage.why_choose_badge,
        why_choose_badge_number: homePage.why_choose_badge_number,
        why_choose_kicker: homePage.why_choose_kicker,
        why_choose_heading: homePage.why_choose_heading,
        why_choose_paragraph: homePage.why_choose_paragraph,
        why_choose_features: homePage.why_choose_features,
        chairman_image: null,
        why_choose_image: null,
        remove_chairman_image: false,
        remove_why_choose_image: false,
    });

    function submit(e) {
        e.preventDefault();
        post(route('admin.home-page.update'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                reset('chairman_image', 'why_choose_image');
                setData('remove_chairman_image', false);
                setData('remove_why_choose_image', false);
            },
        });
    }

    function updateFeature(index, field, value) {
        const next = data.why_choose_features.map((row, i) => (i === index ? { ...row, [field]: value } : row));
        setData('why_choose_features', next);
    }

    function removeFeature(index) {
        if (data.why_choose_features.length <= 1) {
            return;
        }
        setData(
            'why_choose_features',
            data.why_choose_features.filter((_, i) => i !== index),
        );
    }

    function addFeature() {
        if (data.why_choose_features.length >= 6) {
            return;
        }
        setData('why_choose_features', [
            ...data.why_choose_features,
            { icon: 'bolt', title: '', description: '' },
        ]);
    }

    return (
        <AdminLayout title="Home page">
            <Head title="Admin — Home page" />
            <form onSubmit={submit} className="mx-auto max-w-4xl space-y-8">
                <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:p-8">
                    <div className="mb-6 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3a1.5 1.5 0 00-1.5 1.5v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008H12V8.25z"
                                />
                            </svg>
                        </span>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">Chairman section</h2>
                            <p className="text-sm text-slate-500">Title, optional message, and photo</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Section title</label>
                            <input
                                type="text"
                                value={data.chairman_title}
                                onChange={(e) => setData('chairman_title', e.target.value)}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={errors.chairman_title} className="mt-1" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Text (optional)</label>
                            <textarea
                                value={data.chairman_body}
                                onChange={(e) => setData('chairman_body', e.target.value)}
                                rows={3}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                placeholder="Short message above the image…"
                            />
                            <InputError message={errors.chairman_body} className="mt-1" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Photo</label>
                            <div className="mt-2 flex flex-wrap items-start gap-4">
                                <img
                                    src={homePage.chairman_image_url}
                                    alt=""
                                    className="h-28 w-auto max-w-[200px] rounded-lg border border-slate-200 object-cover"
                                />
                                <div className="space-y-2">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setData('chairman_image', e.target.files?.[0] || null)}
                                        className="block w-full text-sm text-slate-600"
                                    />
                                    {homePage.has_chairman_upload && (
                                        <label className="flex items-center gap-2 text-sm text-slate-600">
                                            <input
                                                type="checkbox"
                                                checked={data.remove_chairman_image}
                                                onChange={(e) => setData('remove_chairman_image', e.target.checked)}
                                            />
                                            Remove uploaded image (fallback to default)
                                        </label>
                                    )}
                                    <InputError message={errors.chairman_image} />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:p-8">
                    <div className="mb-6 flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z"
                                />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
                            </svg>
                        </span>
                        <div>
                            <h2 className="text-lg font-semibold text-slate-900">Why choose us</h2>
                            <p className="text-sm text-slate-500">Badge, headings, paragraph, image, and feature cards</p>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Badge label</label>
                            <input
                                type="text"
                                value={data.why_choose_badge}
                                onChange={(e) => setData('why_choose_badge', e.target.value)}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={errors.why_choose_badge} className="mt-1" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Badge number</label>
                            <input
                                type="text"
                                value={data.why_choose_badge_number}
                                onChange={(e) => setData('why_choose_badge_number', e.target.value)}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={errors.why_choose_badge_number} className="mt-1" />
                        </div>
                    </div>

                    <div className="mt-4 space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Small kicker (uppercase line)</label>
                            <input
                                type="text"
                                value={data.why_choose_kicker}
                                onChange={(e) => setData('why_choose_kicker', e.target.value)}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={errors.why_choose_kicker} className="mt-1" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Main heading</label>
                            <input
                                type="text"
                                value={data.why_choose_heading}
                                onChange={(e) => setData('why_choose_heading', e.target.value)}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={errors.why_choose_heading} className="mt-1" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Paragraph</label>
                            <textarea
                                value={data.why_choose_paragraph}
                                onChange={(e) => setData('why_choose_paragraph', e.target.value)}
                                rows={5}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            />
                            <InputError message={errors.why_choose_paragraph} className="mt-1" />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600">Section image</label>
                            <div className="mt-2 flex flex-wrap items-start gap-4">
                                <img
                                    src={homePage.why_choose_image_url}
                                    alt=""
                                    className="h-36 w-auto max-w-[220px] rounded-lg border border-slate-200 object-cover"
                                />
                                <div className="space-y-2">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => setData('why_choose_image', e.target.files?.[0] || null)}
                                        className="block w-full text-sm text-slate-600"
                                    />
                                    {homePage.has_why_choose_upload && (
                                        <label className="flex items-center gap-2 text-sm text-slate-600">
                                            <input
                                                type="checkbox"
                                                checked={data.remove_why_choose_image}
                                                onChange={(e) => setData('remove_why_choose_image', e.target.checked)}
                                            />
                                            Remove uploaded image (fallback to default)
                                        </label>
                                    )}
                                    <InputError message={errors.why_choose_image} />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 sm:p-8">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold text-slate-900">Feature cards (1–6)</h2>
                        <button
                            type="button"
                            onClick={addFeature}
                            disabled={data.why_choose_features.length >= 6}
                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
                        >
                            Add card
                        </button>
                    </div>
                    <InputError message={errors['why_choose_features']} />
                    <div className="space-y-4">
                        {data.why_choose_features.map((row, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                            >
                                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Card {index + 1}</span>
                                    {data.why_choose_features.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => removeFeature(index)}
                                            className="text-xs font-medium text-rose-600 hover:underline"
                                        >
                                            Remove
                                        </button>
                                    )}
                                </div>
                                <div className="grid gap-3 sm:grid-cols-3">
                                    <div>
                                        <label className="block text-xs text-slate-600">Icon</label>
                                        <select
                                            value={row.icon}
                                            onChange={(e) => updateFeature(index, 'icon', e.target.value)}
                                            className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        >
                                            {ICON_OPTIONS.map((opt) => (
                                                <option key={opt.value} value={opt.value}>
                                                    {opt.label}
                                                </option>
                                            ))}
                                        </select>
                                        <InputError message={errors[`why_choose_features.${index}.icon`]} />
                                    </div>
                                    <div className="sm:col-span-2">
                                        <label className="block text-xs text-slate-600">Title</label>
                                        <input
                                            type="text"
                                            value={row.title}
                                            onChange={(e) => updateFeature(index, 'title', e.target.value)}
                                            className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <InputError message={errors[`why_choose_features.${index}.title`]} />
                                    </div>
                                </div>
                                <div className="mt-3">
                                    <label className="block text-xs text-slate-600">Description</label>
                                    <textarea
                                        value={row.description}
                                        onChange={(e) => updateFeature(index, 'description', e.target.value)}
                                        rows={2}
                                        className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                    <InputError message={errors[`why_choose_features.${index}.description`]} />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-50"
                    >
                        Save home page
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
