import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

import { useState } from 'react';

export default function Login({
    status,
    canResetPassword,
}: {
    status?: string;
    canResetPassword: boolean;
}) {
    const [showPopup, setShowPopup] = useState(!!status);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false as boolean,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk Akun" />

            {showPopup && status && (
                <div className="fixed inset-0 flex items-center justify-center z-[9999] p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-100 text-center space-y-4 animate-scale-up">
                        <div className="mx-auto w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center border-2 border-emerald-100 animate-bounce">
                            <span className="text-3xl">🎉</span>
                        </div>
                        <h3 className="text-lg font-black text-slate-800">Registrasi Berhasil!</h3>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            {status}
                        </p>
                        <button
                            type="button"
                            onClick={() => setShowPopup(false)}
                            className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-xs rounded-xl shadow-md transition duration-150"
                        >
                            Masuk Sekarang
                        </button>
                    </div>
                </div>
            )}

            <div className="text-center pb-4">
                <h2 className="text-xl font-black text-slate-800 tracking-tight">Selamat Datang Kembali!</h2>
                <p className="text-xs text-slate-400 mt-1">Silakan masuk ke akun HPP UMKM Anda</p>
            </div>

            <form onSubmit={submit} className="space-y-4 mt-2">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Alamat Email</label>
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
                            autoComplete="username"
                            onChange={(e) => setData('email', e.target.value)}
                            className="block w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 bg-slate-50/50"
                        />
                    </div>
                    <InputError message={errors.email} className="mt-1" />
                </div>

                <div>
                    <div className="flex justify-between items-center">
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Kata Sandi</label>
                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xxs font-bold text-indigo-600 hover:text-indigo-800 transition"
                            >
                                Lupa Sandi?
                            </Link>
                        )}
                    </div>
                    <div className="relative mt-1">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 text-sm">
                            🔒
                        </span>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            required
                            placeholder="••••••••"
                            value={data.password}
                            autoComplete="current-password"
                            onChange={(e) => setData('password', e.target.value)}
                            className="block w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 bg-slate-50/50"
                        />
                    </div>
                    <InputError message={errors.password} className="mt-1" />
                </div>

                <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="rounded border-slate-200 text-indigo-600 focus:ring-indigo-500 h-4 w-4"
                        />
                        <span className="ms-2 text-xs font-semibold text-slate-500 select-none">
                            Ingat saya di perangkat ini
                        </span>
                    </label>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-sm rounded-xl transition duration-150 shadow-md shadow-indigo-200 hover:shadow-lg disabled:opacity-50"
                    >
                        {processing ? 'Menghubungkan...' : 'Masuk Ke Dasbor'}
                    </button>
                </div>

                <div className="text-center pt-4 border-t border-slate-100 mt-6">
                    <p className="text-xs text-slate-400">
                        Belum punya akun bisnis?{' '}
                        <Link
                            href={route('register')}
                            className="font-bold text-indigo-600 hover:text-indigo-800 transition"
                        >
                            Daftar Gratis
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
