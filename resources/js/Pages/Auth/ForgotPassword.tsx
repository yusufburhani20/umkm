import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('password.email'));
    };

    return (
        <GuestLayout>
            <Head title="Pemulihan Kata Sandi" />

            <div className="text-center pb-4">
                <h2 className="text-xl font-black text-slate-800 tracking-tight">Lupa Kata Sandi?</h2>
                <p className="text-xs text-slate-400 mt-1">Kami akan bantu memulihkan akses masuk Anda</p>
            </div>

            <div className="mb-4 text-xs font-semibold text-slate-500 leading-relaxed text-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                Masukkan alamat email Anda yang terdaftar. Kami akan mengirimkan tautan pemulihan sandi secara instan ke email tersebut.
            </div>

            {status && (
                <div className="mb-4 rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-700 border border-emerald-100">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Alamat Email Terdaftar</label>
                    <div className="relative mt-1">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 text-sm">
                            ✉️
                        </span>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            required
                            placeholder="nama@email.com"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="block w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 bg-slate-50/50"
                        />
                    </div>
                    <InputError message={errors.email} className="mt-1" />
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-sm rounded-xl transition duration-150 shadow-md shadow-indigo-200 hover:shadow-lg disabled:opacity-50"
                    >
                        {processing ? 'Mengirim Tautan...' : 'Kirim Tautan Pemulihan'}
                    </button>
                </div>

                <div className="text-center pt-4 border-t border-slate-100 mt-6">
                    <p className="text-xs text-slate-400">
                        Ingat sandi Anda?{' '}
                        <Link
                            href={route('login')}
                            className="font-bold text-indigo-600 hover:text-indigo-800 transition"
                        >
                            Kembali Masuk
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
