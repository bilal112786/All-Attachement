import AdminLayout from '@/Layouts/AdminLayout';
import { Head, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

function categoryOfficeLabel(c) {
    if (!c.leadership_meta) {
        return null;
    }
    return `${c.leadership_meta.title_ur} · ${c.leadership_meta.tag}`;
}

export default function Index({ categories }) {
    const { data, setData, post, processing, reset } = useForm({
        name: '',
        leadership_role: '',
    });
    const [editing, setEditing] = useState(null);
    const editForm = useForm({ name: '', leadership_role: '' });

    function submitNew(e) {
        e.preventDefault();
        post(route('admin.student-categories.store'), {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    function startEdit(row) {
        setEditing(row.id);
        editForm.setData({
            name: row.name,
            leadership_role: row.leadership_role ?? '',
        });
    }

    function saveEdit(id) {
        editForm.patch(route('admin.student-categories.update', id), {
            preserveScroll: true,
            onSuccess: () => {
                setEditing(null);
            },
        });
    }

    function destroyRow(id) {
        if (!window.confirm('Delete this category? Students will lose this assignment.')) {
            return;
        }
        router.delete(route('admin.student-categories.destroy', id), { preserveScroll: true });
    }

    const officeSelectClass =
        'mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500';

    return (
        <AdminLayout title="Student categories">
            <Head title="Admin — Student categories" />
            <div className="mx-auto max-w-3xl space-y-8">
                <form
                    onSubmit={submitNew}
                    className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-900/5"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-1">
                            <label htmlFor="new-cat" className="block text-xs font-medium text-slate-500">
                                New category name
                            </label>
                            <input
                                id="new-cat"
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="mt-1 w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                placeholder="e.g. Undergraduate, صدر…"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="new-office" className="block text-xs font-medium text-slate-500">
                                Office (optional)
                            </label>
                            <select
                                id="new-office"
                                value={data.leadership_role}
                                onChange={(e) => setData('leadership_role', e.target.value)}
                                className={officeSelectClass}
                            >
                                <option value="">— Regular category —</option>
                                <option value="president">صدر (Sadar)</option>
                                <option value="vice_president">نائب صدر (Nayb Sadar)</option>
                            </select>
                        </div>
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-fit rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:opacity-50"
                    >
                        Add category
                    </button>
                </form>

                <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-900/5">
                    {categories.map((row) => (
                        <li
                            key={row.id}
                            className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="min-w-0 flex-1">
                                {editing === row.id ? (
                                    <div className="space-y-3">
                                        <input
                                            type="text"
                                            value={editForm.data.name}
                                            onChange={(e) => editForm.setData('name', e.target.value)}
                                            className="w-full rounded-lg border-slate-200 text-sm shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        />
                                        <div>
                                            <label className="block text-xs font-medium text-slate-500">Office</label>
                                            <select
                                                value={editForm.data.leadership_role}
                                                onChange={(e) =>
                                                    editForm.setData('leadership_role', e.target.value)
                                                }
                                                className={officeSelectClass}
                                            >
                                                <option value="">— Regular —</option>
                                                <option value="president">صدر (Sadar)</option>
                                                <option value="vice_president">نائب صدر (Nayb Sadar)</option>
                                            </select>
                                        </div>
                                    </div>
                                ) : (
                                    <>
                                        <p className="font-medium text-slate-900">{row.name}</p>
                                        {categoryOfficeLabel(row) && (
                                            <p className="mt-0.5 text-xs font-semibold text-emerald-800">
                                                {categoryOfficeLabel(row)}
                                            </p>
                                        )}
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
