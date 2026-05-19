import { Head, Link } from '@inertiajs/react';
import ApplicationLogo from '@/Components/ApplicationLogo';

interface Props {
    auth: {
        user: any;
    };
}

export default function Welcome({ auth }: Props) {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500 selection:text-white font-sans overflow-x-hidden relative">
            <Head title="Kalkulator HPP & Profitabilitas UMKM" />

            {/* Glowing background blobs */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[150px] pointer-events-none"></div>

            {/* Navigation Header */}
            <header className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between border-b border-slate-900 z-50">
                <div className="flex items-center">
                    <ApplicationLogo />
                </div>

                <nav className="flex items-center space-x-4">
                    {auth.user ? (
                        <Link
                            href={route('dashboard')}
                            className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-sm font-bold rounded-xl transition duration-150 shadow shadow-indigo-500/20"
                        >
                            Buka Dasbor
                        </Link>
                    ) : (
                        <>
                            <Link
                                href={route('login')}
                                className="text-sm font-bold text-slate-400 hover:text-slate-200 transition px-3 py-2"
                            >
                                Masuk
                            </Link>
                            <Link
                                href={route('register')}
                                className="px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white text-sm font-bold rounded-xl transition duration-150 shadow shadow-indigo-500/20"
                            >
                                Daftar Gratis
                            </Link>
                        </>
                    )}
                </nav>
            </header>

            {/* Hero Section */}
            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 text-center space-y-12">
                <div className="max-w-4xl mx-auto space-y-6">
                    {/* Premium Tagline Badge */}
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 uppercase tracking-widest">
                        🚀 Solusi Pintar Keuangan UMKM
                    </span>
                    
                    <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-none">
                        Hitung HPP & Margin Profit Usaha Anda{' '}
                        <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
                            Secara Presisi & Otomatis
                        </span>
                    </h1>
                    
                    <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Platform kalkulator harga pokok penjualan cerdas yang memecah kerumitan akuntansi. Didesain khusus untuk UMKM Manufaktur, Ritel/Dagang, dan Jasa.
                    </p>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href={auth.user ? route('dashboard') : route('register')}
                            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-extrabold rounded-2xl transition duration-150 shadow-lg shadow-indigo-500/20 text-center"
                        >
                            Mulai Hitung Gratis Sekarang &rarr;
                        </Link>
                        <a
                            href="#features"
                            className="w-full sm:w-auto px-8 py-4 bg-slate-900/60 hover:bg-slate-900 border border-slate-800 text-slate-300 font-bold rounded-2xl transition text-center"
                        >
                            Pelajari Fitur
                        </a>
                    </div>
                </div>

                {/* Dashboard Showcase Card */}
                <div className="pt-8 max-w-5xl mx-auto">
                    <div className="relative rounded-3xl bg-slate-900/40 border border-slate-800 p-3 sm:p-4 shadow-2xl backdrop-blur-md overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/5 to-emerald-500/5 pointer-events-none"></div>
                        
                        {/* Fake browser bar */}
                        <div className="flex items-center space-x-2 pb-3 px-3 border-b border-slate-800/80 mb-3">
                            <span className="h-3.5 w-3.5 rounded-full bg-rose-500/80"></span>
                            <span className="h-3.5 w-3.5 rounded-full bg-amber-500/80"></span>
                            <span className="h-3.5 w-3.5 rounded-full bg-emerald-500/80"></span>
                            <span className="text-xs text-slate-500 font-mono pl-4">https://hpp-umkm.id/dashboard</span>
                        </div>

                        {/* Interactive UI Mockup */}
                        <div className="bg-slate-950/80 rounded-2xl p-6 text-left grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                            <div className="md:col-span-2 space-y-4">
                                <div className="h-6 w-48 bg-slate-800 rounded-lg animate-pulse"></div>
                                <div className="grid grid-cols-3 gap-3">
                                    <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                                        <span className="text-xxs text-slate-400 font-bold uppercase">HPP Produk</span>
                                        <div className="text-base font-extrabold text-white mt-1">Rp 12.500</div>
                                    </div>
                                    <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                                        <span className="text-xxs text-slate-400 font-bold uppercase">Margin Profit</span>
                                        <div className="text-base font-extrabold text-emerald-400 mt-1">45%</div>
                                    </div>
                                    <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                                        <span className="text-xxs text-slate-400 font-bold uppercase">Rekomendasi Jual</span>
                                        <div className="text-base font-extrabold text-indigo-400 mt-1">Rp 18.125</div>
                                    </div>
                                </div>
                                <div className="h-32 bg-slate-900/60 rounded-xl border border-slate-800 p-4 flex flex-col justify-between">
                                    <div className="space-y-1">
                                        <div className="h-4 w-32 bg-slate-800 rounded animate-pulse"></div>
                                        <div className="h-3 w-56 bg-slate-800 rounded animate-pulse mt-1"></div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <div className="h-8 w-24 bg-indigo-600 rounded-lg"></div>
                                        <div className="h-8 w-24 bg-slate-800 rounded-lg"></div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-slate-900/80 p-5 rounded-2xl border border-slate-800 space-y-4">
                                <div className="h-5 w-32 bg-slate-800 rounded animate-pulse"></div>
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
                                        <span className="text-xs text-slate-300">Tepung Terigu</span>
                                        <span className="text-xs font-bold text-slate-200">150g</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
                                        <span className="text-xs text-slate-300">Mentega Keju</span>
                                        <span className="text-xs font-bold text-slate-200">50g</span>
                                    </div>
                                    <div className="flex justify-between items-center bg-slate-950/60 p-2.5 rounded-lg border border-slate-800/60">
                                        <span className="text-xs text-slate-300">Kemasan Kotak</span>
                                        <span className="text-xs font-bold text-slate-200">1 pcs</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div id="features" className="pt-24 space-y-12">
                    <div className="text-center space-y-3">
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-white">Alur Perhitungan Otomatis & Cerdas</h2>
                        <p className="text-sm text-slate-400 max-w-xl mx-auto">Kami menyederhanakan cara Anda menghitung pengeluaran agar margin profit terkendali penuh.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-6xl mx-auto">
                        <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-8 space-y-4 hover:border-slate-700 transition">
                            <span className="text-3xl">🧭</span>
                            <h3 className="text-lg font-bold text-white">Wizard Pendeteksi Alur</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Cukup isi pertanyaan sederhana layaknya form WhatsApp, sistem secara otomatis mendeteksi model bisnis Anda (Manufaktur, Dagang, Jasa).
                            </p>
                        </div>

                        <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-8 space-y-4 hover:border-slate-700 transition">
                            <span className="text-3xl">⚖️</span>
                            <h3 className="text-lg font-bold text-white">Pembagi Overhead Tetap</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Input tagihan sewa, air, dan internet bulanan Anda. Sistem membaginya secara presisi ke setiap unit produk berdasarkan kapasitas produksi bulanan.
                            </p>
                        </div>

                        <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-8 space-y-4 hover:border-slate-700 transition">
                            <span className="text-3xl">🍲</span>
                            <h3 className="text-lg font-bold text-white">Resep & Pivot Bahan Baku</h3>
                            <p className="text-xs text-slate-400 leading-relaxed">
                                Buat resep formula bahan baku sekali saja, dan gunakan berkali-kali ke produk berbeda. Saat harga bahan naik di pasar, HPP otomatis disimulasikan.
                            </p>
                        </div>
                    </div>
                </div>
            </main>

            {/* Simple footer */}
            <footer className="border-t border-slate-900 py-8 text-center text-xs text-slate-500 relative z-10">
                &copy; 2026 HPP UMKM SaaS Platform. Dibuat untuk Kemakmuran UMKM Indonesia.
            </footer>
        </div>
    );
}
