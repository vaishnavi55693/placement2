import { LayoutDashboard } from 'lucide-react';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <LayoutDashboard className="w-8 h-8 text-primary-600" />
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <p className="text-gray-600">
          Welcome to your Placement Readiness Dashboard. Track your progress and access all features from here.
        </p>
      </div>
    </div>
  );
}
