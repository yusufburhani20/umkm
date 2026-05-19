import InputError from '@/Components/InputError';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <GuestLayout>
            <Head title="Pendaftaran Akun" />

            <div className="text-center pb-4">
                <h2 className="text-xl font-black text-slate-800 tracking-tight">Mulai Bisnis Pintar Anda!</h2>
                <p className="text-xs text-slate-400 mt-1">Daftarkan akun UMKM Anda gratis dalam 10 detik</p>
            </div>

            <form onSubmit={submit} className="space-y-4 mt-2">
                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Nama Lengkap Pemilik</label>
                    <div className="relative mt-1">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 text-sm">
                            👤
                        </span>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            required
                            placeholder="Contoh: Yusuf Burhanudin"
                            value={data.name}
                            autoComplete="name"
                            onChange={(e) => setData('name', e.target.value)}
                            className="block w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 bg-slate-50/50"
                        />
                    </div>
                    <InputError message={errors.name} className="mt-1" />
                </div>

                <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Alamat Email Aktif</label>
                    <div className="relative mt-1">
                        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 text-sm">
                            ✉️
                        </span>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            required
                            placeholder="toko@email.com"
                            value={data.email}
                            autoComplete="username"
                            onChange={(e) => setData('email', e.target.value)}
                            className="block w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 bg-slate-50/50"
                        />
                    </div>
                    <InputError message={errors.email} className="mt-1" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Kata Sandi</label>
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
                                autoComplete="new-password"
                                onChange={(e) => setData('password', e.target.value)}
                                className="block w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 bg-slate-50/50"
                            />
                        </div>
                        <InputError message={errors.password} className="mt-1" />
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide">Konfirmasi Sandi</label>
                        <div className="relative mt-1">
                            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 text-sm">
                                🔑
                            </span>
                            <input
                                id="password_confirmation"
                                type="password"
                                name="password_confirmation"
                                required
                                placeholder="••••••••"
                                value={data.password_confirmation}
                                autoComplete="new-password"
                                onChange={(e) => setData('password_confirmation', e.target.value)}
                                className="block w-full rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-700 bg-slate-50/50"
                            />
                        </div>
                        <InputError message={errors.password_confirmation} className="mt-1" />
                    </div>
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-bold text-sm rounded-xl transition duration-150 shadow-md shadow-indigo-200 hover:shadow-lg disabled:opacity-50"
                    >
                        {processing ? 'Mendaftarkan Akun...' : 'Daftarkan Usaha Saya'}
                    </button>
                </div>

                <div className="text-center pt-4 border-t border-slate-100 mt-6">
                    <p className="text-xs text-slate-400">
                        Sudah memiliki akun?{' '}
                        <Link
                            href={route('login')}
                            className="font-bold text-indigo-600 hover:text-indigo-800 transition"
                        >
                            Masuk Di Sini
                        </Link>
                    </p>
                </div>
            </form>
        </GuestLayout>
    );
}
