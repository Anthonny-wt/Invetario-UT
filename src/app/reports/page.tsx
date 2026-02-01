import AppLayout from '@/components/layout/AppLayout';
import InventoryCharts from '@/components/dashboard/InventoryCharts';

export default function ReportsPage() {
    return (
        <AppLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Reportes Visuales</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Análisis gráfico del inventario (GI)</p>
                </div>

                <InventoryCharts />
            </div>
        </AppLayout>
    );
}
