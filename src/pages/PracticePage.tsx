import { Code } from 'lucide-react';

export function PracticePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Code className="w-8 h-8 text-primary-600" />
        <h1 className="text-2xl font-bold text-gray-900">Practice</h1>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <p className="text-gray-600">
          Solve coding problems across various difficulty levels and topics to prepare for technical interviews.
        </p>
      </div>
    </div>
  );
}
