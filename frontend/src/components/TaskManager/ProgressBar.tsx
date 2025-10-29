interface ProgressBarProps {
  total: number;
  completed: number;
}

export const ProgressBar = ({ total, completed }: ProgressBarProps) => {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-text-secondary font-medium">Прогресс выполнения</span>
        <span className="text-text-primary font-semibold">{percentage}%</span>
      </div>
      <div className="h-2 bg-surface rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-primary rounded-full transition-all duration-slow"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex items-center justify-between text-xs text-text-tertiary">
        <span>{completed} из {total} задач завершено</span>
      </div>
    </div>
  );
};
