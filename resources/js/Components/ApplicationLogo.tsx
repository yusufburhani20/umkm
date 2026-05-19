import { SVGAttributes } from 'react';

export default function ApplicationLogo({ className, ...props }: SVGAttributes<SVGElement> & { className?: string }) {
    return (
        <div className={`flex items-center space-x-3 ${className || ''}`}>
            {/* Stunning geometric SVG icon representing HPP, charts, and growth */}
            <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 shadow-md shadow-indigo-200">
                <svg
                    className="h-5 w-5 text-white"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1="18" y1="20" x2="18" y2="10" />
                    <line x1="12" y1="20" x2="12" y2="4" />
                    <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
                {/* Floating gold dot for success */}
                <span className="absolute top-1 right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
                </span>
            </div>
            
            {/* Premium Typography */}
            <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight bg-gradient-to-r from-indigo-700 via-slate-800 to-emerald-600 bg-clip-text text-transparent">
                    HPP UMKM
                </span>
                <span className="text-xxs font-bold text-slate-400 tracking-widest -mt-1 uppercase">
                    SaaS Platform
                </span>
            </div>
        </div>
    );
}
