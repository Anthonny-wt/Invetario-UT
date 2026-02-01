'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Equipo } from '@/types';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, ResponsiveContainer,
    PieChart, Pie, Cell
} from 'recharts';

export default function InventoryCharts() {
    const [equipos, setEquipos] = useState<Equipo[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            const { data } = await supabase.from('equipos').select('*');
            if (data) setEquipos(data);
            setLoading(false);
        }
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-center text-slate-500">Cargando gráficos...</div>;

    // Process Data

    // 1. By Sede
    const sedeCount = equipos.reduce((acc, curr) => {
        const sede = curr.sede || 'Sin Sede';
        acc[sede] = (acc[sede] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const sedeData = Object.entries(sedeCount).map(([name, value]) => ({ name, value }));

    // 2. By Type (using defaults if empty)
    const typeCount = equipos.reduce((acc, curr) => {
        const type = curr.equipo || 'Otro';
        acc[type] = (acc[type] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    const typeData = Object.entries(typeCount).map(([name, value]) => ({ name, value }));

    // Colors
    const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

    return (
        <div className="space-y-8">

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 className="text-slate-500 text-xs font-medium uppercase">Total Activos</h3>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{equipos.length}</p>
                </div>
                <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h3 className="text-slate-500 text-xs font-medium uppercase">Sedes</h3>
                    <p className="text-3xl font-bold text-blue-500 mt-1">{sedeData.length}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Chart 1: Equipos por Sede */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm min-h-[400px]">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Distribución por Sede</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={sedeData}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={({ name, percent }: any) => `${name} ${(percent * 100).toFixed(0)}%`}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                            >
                                {sedeData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <RechartsTooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Chart 2: Tipos de Equipo */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm min-h-[400px]">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Equipos por Tipo</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={typeData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                            <XAxis dataKey="name" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <RechartsTooltip cursor={{ fill: '#334155', opacity: 0.2 }} contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }} />
                            <Legend />
                            <Bar dataKey="value" name="Cantidad" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

            </div>
        </div>
    );
}
