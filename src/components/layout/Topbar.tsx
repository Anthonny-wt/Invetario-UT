'use client';

import { Bell, Search } from 'lucide-react';

const Topbar = () => {
    return (
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sticky top-0 z-10 ml-64">
            <div className="flex items-center gap-4">
                {/* Search removed as requested */}
            </div>

            <div className="flex items-center gap-4">
                <button className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-slate-900 dark:text-white">Admin Usuario</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Administrador IT</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white dark:ring-slate-800">
                        AD
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
