'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Equipo } from '@/types';
import AppLayout from '@/components/layout/AppLayout';
import { User, Shield } from 'lucide-react';

interface UserSummary {
    name: string;
    assetCount: number;
    sedes: string[];
}

export default function UsersPage() {
    const [users, setUsers] = useState<UserSummary[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchUsers() {
            // Since we don't have a dedicated users table, we extract them from the inventory
            const { data } = await supabase.from('equipos').select('nombre_usuario, sede');

            if (data) {
                const userMap = new Map<string, UserSummary>();

                data.forEach((item: any) => {
                    const name = item.nombre_usuario || 'Sin Asignar';
                    if (!userMap.has(name)) {
                        userMap.set(name, { name, assetCount: 0, sedes: [] });
                    }
                    const user = userMap.get(name)!;
                    user.assetCount++;
                    if (item.sede && !user.sedes.includes(item.sede)) {
                        user.sedes.push(item.sede);
                    }
                });

                setUsers(Array.from(userMap.values()));
            }
            setLoading(false);
        }
        fetchUsers();
    }, []);

    return (
        <AppLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Gestión de Usuarios</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        Usuarios identificados con equipos asignados.
                    </p>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                            <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-semibold text-slate-500 dark:text-slate-300">
                                <tr>
                                    <th className="px-6 py-4">Usuario</th>
                                    <th className="px-6 py-4">Equipos Asignados</th>
                                    <th className="px-6 py-4">Sedes</th>
                                    <th className="px-6 py-4">Rol</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                {loading ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">Cargando usuarios...</td>
                                    </tr>
                                ) : users.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-8 text-center text-slate-500">No se encontraron usuarios.</td>
                                    </tr>
                                ) : (
                                    users.map((user, idx) => (
                                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full text-blue-600 dark:text-blue-400">
                                                    <User className="w-5 h-5" />
                                                </div>
                                                {user.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                                                    {user.assetCount} activos
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-xs">
                                                {user.sedes.join(', ')}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="flex items-center gap-1 text-xs text-slate-500">
                                                    <Shield className="w-3 h-3" />
                                                    Usuario Inventario
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
