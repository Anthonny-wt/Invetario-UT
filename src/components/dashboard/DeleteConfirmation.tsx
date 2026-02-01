'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Equipo } from '@/types';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmationProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    assetToDelete: Equipo | null;
}

export default function DeleteConfirmation({ isOpen, onClose, onSuccess, assetToDelete }: DeleteConfirmationProps) {
    const [loading, setLoading] = useState(false);

    if (!isOpen || !assetToDelete) return null;

    async function handleDelete() {
        if (!assetToDelete) return;
        setLoading(true);
        try {
            const { error } = await supabase
                .from('equipos')
                .delete()
                .eq('id', assetToDelete.id);

            if (error) throw error;
            onSuccess();
            onClose();
        } catch (error: any) {
            alert('Error deleting asset: ' + error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-xl w-full max-w-md p-6">
                <div className="flex items-center gap-4 mb-4 text-amber-500">
                    <AlertTriangle className="w-8 h-8" />
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Confirmar Eliminación</h2>
                </div>

                <p className="text-slate-600 dark:text-slate-300 mb-6">
                    ¿Estás seguro de que deseas eliminar el equipo <strong>{assetToDelete.nombre_equipo}</strong>?
                    Esta acción no se puede deshacer.
                </p>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleDelete}
                        disabled={loading}
                        className="px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white font-medium transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Eliminando...' : 'Eliminar'}
                    </button>
                </div>
            </div>
        </div>
    );
}
