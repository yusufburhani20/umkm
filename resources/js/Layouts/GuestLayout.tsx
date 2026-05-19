import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="relative flex min-h-screen items-center justify-center bg-slate-900 px-4 py-12 sm:px-6 lg:px-8 overflow-hidden font-sans">
            
            {/* Dynamic decorative backdrop animations/blobs */}
            <div className="absolute top-[-20%] left-[-10%] h-[600px] w-[600px] rounded-full bg-indigo-500/10 blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"></div>
            
            <div className="relative w-full max-w-md space-y-8 z-10">
                {/* Brand Logo header */}
                <div className="flex flex-col items-center justify-center text-center">
                    <Link href="/" className="transition hover:scale-105 duration-200">
                        <ApplicationLogo className="scale-125" />
                    </Link>
                    <p className="mt-3 text-sm font-semibold text-slate-400">
                        Kelola Margin & Kalkulasi HPP UMKM Anda Secara Real-time
                    </p>
                </div>

                {/* Elegant Glassmorphic Container Card */}
                <div className="bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl p-8 sm:p-10 transition duration-300">
                    {children}
                </div>
                
                {/* Small Trust footer */}
                <div className="text-center text-xs text-slate-500">
                    &copy; 2026 HPP UMKM SaaS. Semua Hak Dilindungi.
                </div>
            </div>
        </div>
    );
}
