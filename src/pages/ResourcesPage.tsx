import { BookOpen } from 'lucide-react';

export function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <BookOpen className="w-8 h-8 text-primary-600" />
        <h1 className="text-2xl font-bold text-gray-900">Resources</h1>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <p className="text-gray-600">
          Access study materials, guides, and curated resources to boost your preparation.
        </p>
      </div>
    </div>
  );
}
