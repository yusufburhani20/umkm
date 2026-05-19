import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import { Link, usePage } from '@inertiajs/react';
import { PropsWithChildren, ReactNode, useState, useEffect } from 'react';

export default function Authenticated({
    header,
    children,
}: PropsWithChildren<{ header?: ReactNode }>) {
    const user = usePage().props.auth.user;
    const [timeString, setTimeString] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            const months = [
                'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
            ];
            
            const dayName = days[now.getDay()];
            const date = now.getDate();
            const monthName = months[now.getMonth()];
            const year = now.getFullYear();
            
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            
            const offset = -now.getTimezoneOffset();
            let tzSuffix = '';
            if (offset === 420) {
                tzSuffix = ' WIB';
            } else if (offset === 480) {
                tzSuffix = ' WITA';
            } else if (offset === 540) {
                tzSuffix = ' WIT';
            } else {
                const offsetHours = Math.floor(Math.abs(offset) / 60);
                const sign = offset >= 0 ? '+' : '-';
                tzSuffix = ` UTC${sign}${offsetHours}`;
            }
            
            setTimeString(`${dayName}, ${date} ${monthName} ${year} • ${hours}:${minutes}:${seconds}${tzSuffix}`);
        };
        
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Check active routes
    const isCurrent = (routeName: string) => {
        if (routeName === 'dashboard') {
            return route().current('dashboard');
        }
        return route().current(`${routeName}.*`) || route().current(routeName);
    };

    const navItems = [
        {
            name: 'Dashboard',
            route: 'dashboard',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
                </svg>
            )
        },
        {
            name: 'Bahan Baku',
            route: 'materials.index',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
            )
        },
        {
            name: 'Biaya Overhead',
            route: 'overheads.index',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            )
        },
        {
            name: 'Produk & HPP',
            route: 'products.index',
            icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
            )
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 flex">
            {/* Sidebar Navigation */}
            <aside 
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-white text-slate-700 flex flex-col justify-between transform transition-transform duration-300 border-r border-slate-200/80 shadow-sm ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } lg:translate-x-0 lg:static lg:h-screen lg:flex-shrink-0`}
            >
                <div>
                    {/* Header Logo & Application Name Redesigned */}
                    <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100">
                        <Link href="/" className="flex items-center space-x-3">
                            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-indigo-700 flex items-center justify-center shadow-md shadow-indigo-500/20 text-white font-extrabold text-lg tracking-tight">
                                H
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-black text-slate-800 tracking-tight leading-none">HPP UMKM</span>
                                <span className="text-[9px] font-extrabold text-indigo-600 tracking-wider uppercase mt-1">SAAS PLATFORM</span>
                            </div>
                        </Link>
                        {/* Close button on mobile */}
                        <button 
                            onClick={() => setSidebarOpen(false)}
                            className="lg:hidden p-1 rounded-md text-slate-400 hover:text-slate-600 focus:outline-none"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Navigation Menu */}
                    <nav className="mt-6 px-4 space-y-1">
                        {navItems.map((item) => {
                            const active = isCurrent(item.route);
                            return (
                                <Link
                                    key={item.name}
                                    href={route(item.route)}
                                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 ${
                                        active 
                                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/25' 
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                                    }`}
                                >
                                    {item.icon}
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </aside>

            {/* Main Area */}
            <div className="flex-1 flex flex-col min-w-0 overflow-y-auto lg:h-screen">
                {/* Custom Top Header */}
                <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 shrink-0 shadow-sm">
                    <div className="flex items-center space-x-4">
                        {/* Mobile menu trigger */}
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        
                        {/* App branding & Current customer's Business Name */}
                        <div>
                            <span className="text-xxs font-extrabold text-indigo-600 uppercase tracking-widest block leading-none">HPP UMKM SaaS</span>
                            <span className="text-sm font-extrabold text-slate-800 block mt-0.5">Portal Akun Bisnis</span>
                        </div>
                    </div>

                    {/* Clock, Day & Current Date information (Premium UI Request) */}
                    <div className="hidden md:flex items-center bg-slate-50 border border-slate-200/80 px-4 py-1.5 rounded-full shadow-inner space-x-2">
                        <svg className="w-4 h-4 text-indigo-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-xs font-bold text-slate-600 font-mono tracking-tight">{timeString}</span>
                    </div>

                    {/* User Profile dropdown */}
                    <div className="flex items-center space-x-4">
                        <Dropdown>
                            <Dropdown.Trigger>
                                <button type="button" className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 transition focus:outline-none">
                                    <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden sm:inline text-xs font-extrabold text-slate-700">{user.name}</span>
                                    <svg className="w-4 h-4 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </Dropdown.Trigger>
                            <Dropdown.Content>
                                <Dropdown.Link href={route('profile.edit')}>
                                    Profile Settings
                                </Dropdown.Link>
                                <Dropdown.Link href={route('logout')} method="post" as="button">
                                    Log Out
                                </Dropdown.Link>
                            </Dropdown.Content>
                        </Dropdown>
                    </div>
                </header>

                {/* Sub-header (only when specific children page provides a header parameter) */}
                {header && (
                    <div className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
                        {header}
                    </div>
                )}

                {/* Main Content Render Area */}
                <main className="flex-1 p-6 max-w-7xl w-full mx-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
