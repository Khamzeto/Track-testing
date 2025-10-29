import { TaskFilter } from '@/types/task';

interface TaskFiltersProps {
  activeFilter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  taskCounts: {
    all: number;
    pending: number;
    in_progress: number;
    done: number;
  };
}

const filters: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'Все' },
  { value: 'pending', label: 'В ожидании' },
  { value: 'in_progress', label: 'В процессе' },
  { value: 'done', label: 'Завершено' },
];

export const TaskFilters = ({ activeFilter, onFilterChange, taskCounts }: TaskFiltersProps) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((filter) => {
        const count = taskCounts[filter.value];
        const isActive = activeFilter === filter.value;
        
        return (
          <button
            key={filter.value}
            onClick={() => onFilterChange(filter.value)}
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
              transition-all duration-fast hover:scale-105 active:scale-95
              ${isActive 
                ? 'bg-white text-black' 
                : 'bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary border border-border'
              }
            `}
          >
            {filter.label}
            <span className={`
              px-1.5 py-0.5 rounded text-xs font-semibold
              ${isActive ? 'bg-black/20' : 'bg-border'}
            `}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
