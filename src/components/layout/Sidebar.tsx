import Link from 'next/link';
import { LayoutDashboard, BarChart3, Settings, Users, LogOut } from 'lucide-react';


const Sidebar = () => {
    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col fixed left-0 top-0 h-full border-r border-slate-800">
            <div className="p-6 border-b border-slate-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                    Inventario UT
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <Link
                    href="/"
                    className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-all duration-200 group"
                >
                    <LayoutDashboard className="w-5 h-5 group-hover:text-blue-400" />
                    <span className="font-medium">Dashboard</span>
                </Link>

                <Link
                    href="/reports"
                    className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-all duration-200 group"
                >
                    <BarChart3 className="w-5 h-5 group-hover:text-blue-400" />
                    <span className="font-medium">Reportes</span>
                </Link>

                <Link
                    href="/users"
                    className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-all duration-200 group"
                >
                    <Users className="w-5 h-5 group-hover:text-blue-400" />
                    <span className="font-medium">Usuarios</span>
                </Link>

                <Link
                    href="/settings"
                    className="flex items-center gap-3 px-4 py-3 text-slate-300 hover:bg-slate-800 hover:text-white rounded-lg transition-all duration-200 group"
                >
                    <Settings className="w-5 h-5 group-hover:text-blue-400" />
                    <span className="font-medium">Configuración</span>
                </Link>
            </nav>

            <div className="p-4 border-t border-slate-800">
                <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-950/30 w-full rounded-lg transition-all duration-200">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Cerrar Sesión</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
