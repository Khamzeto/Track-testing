import { ReactNode } from 'react';

interface StatsCardProps {
  label: string;
  value: number;
  icon: ReactNode;
  gradient?: string;
}

export const StatsCard = ({ label, value, icon, gradient = 'bg-surface' }: StatsCardProps) => {
  return (
    <div className="relative overflow-hidden bg-surface border border-border rounded-xl p-4 hover:border-border-hover transition-all duration-base group">
      <div className={`absolute inset-0 opacity-5 ${gradient}`} />
      <div className="relative flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${gradient}`}>
          {icon}
        </div>
        <div>
          <div className="text-2xl font-bold text-text-primary">{value}</div>
          <div className="text-xs text-text-secondary">{label}</div>
        </div>
      </div>
    </div>
  );
};
