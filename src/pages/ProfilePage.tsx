import { User } from 'lucide-react';

export function ProfilePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <User className="w-8 h-8 text-primary-600" />
        <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <p className="text-gray-600">
          Manage your profile settings and track your overall progress.
        </p>
      </div>
    </div>
  );
}
