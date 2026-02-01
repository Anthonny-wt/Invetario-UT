'use client';

import Link from 'next/link';
import { LayoutDashboard, BarChart3, Settings, Users, LogOut } from 'lucide-react';
import { createClient } from '@/lib/supabaseClient';
import { useRouter, usePathname } from 'next/navigation';
import { useState } from 'react';

const Sidebar = () => {
    const router = useRouter();
    const pathname = usePathname();
    const supabase = createClient();
    const [loading, setLoading] = useState(false);

    const handleLogout = async () => {
        setLoading(true);
        await supabase.auth.signOut();
        router.push('/login');
        router.refresh();
    };

    const isActive = (path: string) => pathname === path;

    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0 h-full border-r border-slate-800">
            <div className="p-6 border-b border-slate-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                    Inventario UT
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <Link
                    href="/dashboard"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive('/dashboard')
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                >
                    <LayoutDashboard className={`w-5 h-5 ${isActive('/dashboard') ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                    <span className="font-medium">Dashboard</span>
                </Link>

                <Link
                    href="/reports"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive('/reports')
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                >
                    <BarChart3 className={`w-5 h-5 ${isActive('/reports') ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                    <span className="font-medium">Reportes</span>
                </Link>

                <Link
                    href="/users"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive('/users')
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                >
                    <Users className={`w-5 h-5 ${isActive('/users') ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                    <span className="font-medium">Usuarios</span>
                </Link>

                <Link
                    href="/settings"
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive('/settings')
                            ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                        }`}
                >
                    <Settings className={`w-5 h-5 ${isActive('/settings') ? 'text-blue-400' : 'group-hover:text-blue-400'}`} />
                    <span className="font-medium">Configuración</span>
                </Link>
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button
                    onClick={handleLogout}
                    disabled={loading}
                    className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-950/30 w-full rounded-lg transition-all duration-200 disabled:opacity-50"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">{loading ? 'Cerrando...' : 'Cerrar Sesión'}</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
