'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { supabase } from '@/lib/supabaseClient';
import { Equipo } from '@/types';

interface AssetModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    assetToEdit?: Equipo | null;
}

export default function AssetModal({ isOpen, onClose, onSuccess, assetToEdit }: AssetModalProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<Partial<Equipo>>({
        nombre_equipo: '',
        codigo_patrimonial: '',
        nombre_usuario: '',
        sede: '',
        direccion_ip: '',
        sistema_operativo: '',
        equipo: 'Desktop', // Default
        marca: '',
        modelo: ''
    });

    useEffect(() => {
        if (assetToEdit) {
            setFormData(assetToEdit);
        } else {
            setFormData({
                nombre_equipo: '',
                codigo_patrimonial: '',
                nombre_usuario: '',
                sede: '',
                direccion_ip: '',
                sistema_operativo: '',
                equipo: 'Desktop',
                marca: '',
                modelo: ''
            });
        }
    }, [assetToEdit, isOpen]);

    if (!isOpen) return null;

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);

        try {
            if (assetToEdit) {
                // Update
                const { error } = await supabase
                    .from('equipos')
                    .update(formData)
                    .eq('id', assetToEdit.id);
                if (error) throw error;
            } else {
                // Create
                const { error } = await supabase
                    .from('equipos')
                    .insert([formData]);
                if (error) throw error;
            }
            onSuccess();
            onClose();
        } catch (error: any) {
            alert('Error saving asset: ' + error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center p-6 border-b border-slate-200 dark:border-slate-800">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        {assetToEdit ? 'Editar Activo' : 'Nuevo Activo'}
                    </h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Nombre Equipo</label>
                            <input
                                required
                                type="text"
                                value={formData.nombre_equipo || ''}
                                onChange={e => setFormData({ ...formData, nombre_equipo: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Código Patrimonial</label>
                            <input
                                required
                                type="text"
                                value={formData.codigo_patrimonial || ''}
                                onChange={e => setFormData({ ...formData, codigo_patrimonial: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Usuario Asignado</label>
                            <input
                                type="text"
                                value={formData.nombre_usuario || ''}
                                onChange={e => setFormData({ ...formData, nombre_usuario: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Sede</label>
                            <select
                                value={formData.sede || ''}
                                onChange={e => setFormData({ ...formData, sede: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="">Seleccionar Sede</option>
                                <option value="UT - AYACUCHO">UT - AYACUCHO</option>
                                <option value="UT - CENTRAL">UT - CENTRAL</option>
                                {/* Add more options as observed from data or requested */}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Dirección IP</label>
                            <input
                                type="text"
                                value={formData.direccion_ip || ''}
                                onChange={e => setFormData({ ...formData, direccion_ip: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Sistema Operativo</label>
                            <input
                                type="text"
                                value={formData.sistema_operativo || ''}
                                onChange={e => setFormData({ ...formData, sistema_operativo: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Tipo de Equipo</label>
                            <select
                                value={formData.equipo || 'Desktop'}
                                onChange={e => setFormData({ ...formData, equipo: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            >
                                <option value="Desktop">Desktop / PC</option>
                                <option value="Laptop">Laptop / Portátil</option>
                                <option value="Server">Servidor</option>
                                <option value="Monitor">Monitor</option>
                                <option value="Printer">Impresora</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Marca</label>
                            <input
                                type="text"
                                value={formData.marca || ''}
                                onChange={e => setFormData({ ...formData, marca: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Modelo</label>
                            <input
                                type="text"
                                value={formData.modelo || ''}
                                onChange={e => setFormData({ ...formData, modelo: e.target.value })}
                                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Guardando...' : (assetToEdit ? 'Actualizar' : 'Crear Activo')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
