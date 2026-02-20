import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function EmptyState({ icon: Icon, title, description }: EmptyStateProps) {
  return (
    <div className="bg-card rounded-xl p-12 border border-gray-800 text-center">
      <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-4">
        <Icon className="text-gray-600" size={32} />
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gray-300">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </div>
  );
}