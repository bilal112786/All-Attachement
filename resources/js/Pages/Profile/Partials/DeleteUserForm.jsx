import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';

const inputClass =
    'mt-1 block w-full rounded-xl border-slate-300 shadow-sm focus:border-rose-500 focus:ring-rose-500';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-6 ${className}`}>
            <header className="border-b border-rose-200/60 pb-5">
                <h2 className="text-lg font-semibold text-rose-950">Delete account</h2>
                <p className="mt-1 text-sm text-rose-900/80">
                    Account delete hone ke baad data wapas nahi aay ga. Pehle jo rakhnā hai save kar len.
                </p>
            </header>

            <DangerButton
                onClick={confirmUserDeletion}
                className="!rounded-xl !bg-rose-600 !px-5 !py-2.5 !text-sm !font-semibold !normal-case !tracking-normal hover:!bg-rose-700 focus:!ring-rose-500"
            >
                Delete account
            </DangerButton>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deleteUser} className="p-6">
                    <h2 className="text-lg font-semibold text-slate-900">
                        Account delete karne ka yakeen hai?
                    </h2>

                    <p className="mt-2 text-sm text-slate-600">
                        Sab data permanently delete ho jay ga. Tasdeek ke liye apna password likhen.
                    </p>

                    <div className="mt-6">
                        <InputLabel htmlFor="password" value="Password" className="sr-only" />

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className={inputClass}
                            isFocused
                            placeholder="Password"
                        />

                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <SecondaryButton
                            onClick={closeModal}
                            className="!rounded-xl border-slate-300 !normal-case !tracking-normal"
                        >
                            Cancel
                        </SecondaryButton>

                        <DangerButton className="!rounded-xl !normal-case !tracking-normal" disabled={processing}>
                            Delete account
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
