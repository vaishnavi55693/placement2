import { ClipboardCheck } from 'lucide-react';

export function AssessmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <ClipboardCheck className="w-8 h-8 text-primary-600" />
        <h1 className="text-2xl font-bold text-gray-900">Assessments</h1>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 p-8">
        <p className="text-gray-600">
          Take mock assessments to test your knowledge and get ready for placement exams.
        </p>
      </div>
    </div>
  );
}
