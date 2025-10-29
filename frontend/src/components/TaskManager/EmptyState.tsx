import { Button } from './Button';

interface EmptyStateProps {
  filter: string;
  searchQuery: string;
  onCreateTask: () => void;
}

export const EmptyState = ({ filter, searchQuery, onCreateTask }: EmptyStateProps) => {
  const isFiltered = filter !== 'all' || searchQuery !== '';
  
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 animate-fade-in">
      <div className="w-32 h-32 mb-8 relative">
        <div className="absolute inset-0 bg-gradient-primary opacity-10 rounded-full animate-pulse" />
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative">
          <rect x="20" y="30" width="80" height="70" rx="8" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M35 50H85M35 65H85M35 80H65" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20 45H100" stroke="url(#gradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(217, 91%, 60%)" />
              <stop offset="100%" stopColor="hsl(258, 90%, 66%)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      <h3 className="text-2xl font-bold text-text-primary mb-3">
        {isFiltered ? 'Задачи не найдены' : 'Начните с первой задачи'}
      </h3>
      
      <p className="text-base text-text-secondary mb-8 text-center max-w-md">
        {isFiltered 
          ? 'Попробуйте изменить фильтры или создать новую задачу'
          : 'Организуйте свою работу эффективно с помощью нашего менеджера задач'
        }
      </p>
      
      {!isFiltered && (
        <Button onClick={onCreateTask} variant="primary" size="lg">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
            <path d="M10 4.16669V15.8334M4.16667 10H15.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Создать первую задачу
        </Button>
      )}
    </div>
  );
};
