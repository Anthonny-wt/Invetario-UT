import AppLayout from '@/components/layout/AppLayout';
import EquiposTable from '@/components/dashboard/EquiposTable';

export default function Home() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Panel de Control</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Gestión general del inventario</p>
        </div>

        <EquiposTable />
      </div>
    </AppLayout>
  );
}
