import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ cities }) {
    const { data, setData, post, processing, reset } = useForm({ name: '' });
    const [editing, setEditing] = useState(null);
    const editForm = useForm({ name: '' });

    function submitNew(e) {
        e.preventDefault();
        post(route('admin.cities.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    function startEdit(row) {
        setEditing(row.id);
        editForm.setData('name', row.name);
    }

    function saveEdit(id) {
        editForm.patch(route('admin.cities.update', id), {
            preserveScroll: true,
            onSuccess: () => setEditing(null),
        });
    }

    function destroyRow(id) {
        if (!window.confirm('Delete this city? Students will lose this assignment.')) {
            return;
        }
        router.delete(route('admin.cities.destroy', id), { preserveScroll: true });
    }

    return (
        <AdminLayout title="Cities">
            <Head title="Admin — Cities" />
            <div className="mx-auto max-w-3xl space-y-8">
                <form
                    onSubmit={submitNew}
                    className="flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5 sm:flex-row sm:items-end"
                >
                    <div className="flex-1">
                        <label htmlFor="new-city" className="block text-xs font-medium text-slate-500">
                            New city name
                        </label>
                        <input
                            id="new-city"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                            placeholder="e.g. Karachi, Lahore…"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-50"
                    >
                        Add city
                    </button>
                </form>

                <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
                    {cities.map((row) => (
                        <li key={row.id} className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0 flex-1">
                                {editing === row.id ? (
                                    <input
                                        type="text"
                                        value={editForm.data.name}
                                        onChange={(e) => editForm.setData('name', e.target.value)}
                                        className="w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    />
                                ) : (
                                    <>
                                        <p className="font-medium text-slate-900">{row.name}</p>
                                        <p className="text-xs text-slate-500">{row.users_count} students</p>
                                    </>
                                )}
                            </div>
                            <div className="flex shrink-0 gap-2">
                                {editing === row.id ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => saveEdit(row.id)}
                                            disabled={editForm.processing}
                                            className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500"
                                        >
                                            Save
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setEditing(null)}
                                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                                        >
                                            Cancel
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => startEdit(row)}
                                            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => destroyRow(row.id)}
                                            className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50"
                                        >
                                            Delete
                                        </button>
                                    </>
                                )}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </AdminLayout>
    );
}
