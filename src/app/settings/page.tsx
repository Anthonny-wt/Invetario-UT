import AppLayout from '@/components/layout/AppLayout';

export default function SettingsPage() {
    return (
        <AppLayout>
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Configuración</h1>
                <p className="text-slate-500 max-w-md">
                    Ajustes del sistema y preferencias.
                    Próximamente disponible.
                </p>
            </div>
        </AppLayout>
    );
}
