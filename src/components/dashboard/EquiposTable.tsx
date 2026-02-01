'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Equipo } from '@/types';
import { Monitor, Laptop, Server, Search, Plus, Pencil, Trash2 } from 'lucide-react';
import AssetModal from './AssetModal';
import DeleteConfirmation from './DeleteConfirmation';

export default function EquiposTable() {
    const [equipos, setEquipos] = useState<Equipo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [activeFilter, setActiveFilter] = useState('TODOS');

    // Modal states
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingAsset, setEditingAsset] = useState<Equipo | null>(null);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const [deletingAsset, setDeletingAsset] = useState<Equipo | null>(null);

    useEffect(() => {
        fetchEquipos();
    }, []);

    async function fetchEquipos() {
        try {
            setLoading(true);
            const { data, error } = await supabase
                .from('equipos')
                .select('*')
                .order('id', { ascending: true });

            if (error) throw error;
            setEquipos(data || []);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    const handleCreate = () => {
        setEditingAsset(null);
        setIsModalOpen(true);
    };

    const handleEdit = (equipo: Equipo) => {
        setEditingAsset(equipo);
        setIsModalOpen(true);
    };

    const handleDeleteClick = (equipo: Equipo) => {
        setDeletingAsset(equipo);
        setIsDeleteOpen(true);
    };

    const onOperationSuccess = () => {
        fetchEquipos(); // Refresh list
    };

    const filteredEquipos = equipos.filter(equipo => {
        const matchesSearch = Object.values(equipo).some(val =>
            String(val).toLowerCase().includes(searchTerm.toLowerCase())
        );
        const matchesFilter = activeFilter === 'TODOS' ||
            (equipo.marca && equipo.marca.toLowerCase().includes(activeFilter.toLowerCase()));

        return matchesSearch && matchesFilter;
    });

    const getIcon = (type: string) => {
        const lower = type?.toLowerCase() || '';
        if (lower.includes('laptop') || lower.includes('portatil')) return <Laptop className="w-5 h-5 text-blue-500" />;
        if (lower.includes('server') || lower.includes('idrato')) return <Server className="w-5 h-5 text-purple-500" />;
        return <Monitor className="w-5 h-5 text-slate-500" />;
    };

    return (
        <>
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center flex-wrap gap-4">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Inventario de Equipos</h2>

                    <div className="flex gap-2">
                        {['TODOS', 'DELL', 'HP', 'WATEC'].map((brand) => (
                            <button
                                key={brand}
                                onClick={() => setActiveFilter(brand)}
                                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeFilter === brand
                                        ? 'bg-blue-600 text-white shadow-sm'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700'
                                    }`}
                            >
                                {brand === 'TODOS' ? 'Todos' : brand}
                            </button>
                        ))}
                    </div>

                    <div className="flex gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Buscar..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500 outline-none text-sm w-64 text-slate-900 dark:text-white"
                            />
                        </div>

                        <button
                            onClick={handleCreate}
                            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Nuevo Activo
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                        <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-semibold text-slate-500 dark:text-slate-300">
                            <tr>
                                <th className="px-6 py-4">Equipo</th>
                                <th className="px-6 py-4">Usuario</th>
                                <th className="px-6 py-4">Sede</th>
                                <th className="px-6 py-4">IP</th>
                                <th className="px-6 py-4">Sistema Operativo</th>
                                <th className="px-6 py-4">Código</th>
                                <th className="px-6 py-4 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {loading ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-slate-500">Cargando datos...</td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-red-500">Error: {error}</td>
                                </tr>
                            ) : filteredEquipos.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-8 text-center text-slate-500">No se encontraron equipos.</td>
                                </tr>
                            ) : (
                                filteredEquipos.map((equipo) => (
                                    <tr key={equipo.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                                            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                                                {getIcon(equipo.equipo)}
                                            </div>
                                            <div>
                                                <p>{equipo.nombre_equipo}</p>
                                                <p className="text-xs text-slate-500">{equipo.marca} {equipo.modelo}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">{equipo.nombre_usuario}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                                                {equipo.sede}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs">{equipo.direccion_ip}</td>
                                        <td className="px-6 py-4">{equipo.sistema_operativo}</td>
                                        <td className="px-6 py-4 font-mono text-xs">{equipo.codigo_patrimonial}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(equipo)}
                                                    className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                                    title="Editar"
                                                >
                                                    <Pencil className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteClick(equipo)}
                                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                    title="Eliminar"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <AssetModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSuccess={onOperationSuccess}
                assetToEdit={editingAsset}
            />

            <DeleteConfirmation
                isOpen={isDeleteOpen}
                onClose={() => setIsDeleteOpen(false)}
                onSuccess={onOperationSuccess}
                assetToDelete={deletingAsset}
            />
        </>
    );
}
