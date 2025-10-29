import { Task, TaskStatus } from '@/types/task';
import { StatusDropdown } from './StatusDropdown';

interface TaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

export const TaskItem = ({ task, onEdit, onDelete, onStatusChange }: TaskItemProps) => {
  return (
    <div className="bg-background border border-border rounded-2xl p-6 hover:border-border-hover transition-all duration-base animate-fade-in group relative overflow-hidden">
      {/* Subtle gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-5 transition-opacity duration-base pointer-events-none" />
      
      <div className="relative flex items-start justify-between gap-4 mb-4">
        <StatusDropdown
          currentStatus={task.status}
          onChange={(status) => onStatusChange(task.id, status)}
        />
        
        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(task)}
            className="p-2.5 text-text-tertiary hover:text-interactive hover:bg-interactive-bg rounded-xl transition-all duration-fast hover:scale-110 active:scale-95"
            title="Редактировать"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.75 2.25C12.9489 2.05109 13.1858 1.89266 13.4472 1.78439C13.7087 1.67611 13.9894 1.62012 14.2729 1.62012C14.5565 1.62012 14.8371 1.67611 15.0986 1.78439C15.3601 1.89266 15.597 2.05109 15.7959 2.25C15.9948 2.44891 16.1532 2.68577 16.2615 2.94725C16.3698 3.20873 16.4258 3.48937 16.4258 3.77292C16.4258 4.05647 16.3698 4.33711 16.2615 4.59859C16.1532 4.86007 15.9948 5.09693 15.7959 5.29584L5.62518 15.4666L1.50018 16.5L2.53351 12.375L12.75 2.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          
          <button
            onClick={() => onDelete(task.id)}
            className="p-2.5 text-text-tertiary hover:text-destructive hover:bg-destructive-bg rounded-xl transition-all duration-fast hover:scale-110 active:scale-95"
            title="Удалить"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2.25 4.5H3.75H15.75" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 4.5V3C6 2.60218 6.15804 2.22064 6.43934 1.93934C6.72064 1.65804 7.10218 1.5 7.5 1.5H10.5C10.8978 1.5 11.2794 1.65804 11.5607 1.93934C11.842 2.22064 12 2.60218 12 3V4.5M14.25 4.5V15C14.25 15.3978 14.092 15.7794 13.8107 16.0607C13.5294 16.342 13.1478 16.5 12.75 16.5H5.25C4.85218 16.5 4.47064 16.342 4.18934 16.0607C3.90804 15.7794 3.75 15.3978 3.75 15V4.5H14.25Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="relative space-y-3">
        <h3 className="text-lg font-semibold text-text-primary leading-snug break-words">
          {task.title}
        </h3>
        
        <p className="text-sm text-text-secondary leading-relaxed break-words whitespace-pre-wrap">
          {task.description}
        </p>
        
        <div className="flex items-center gap-2 pt-2 text-xs text-text-tertiary">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 13C10.3137 13 13 10.3137 13 7C13 3.68629 10.3137 1 7 1C3.68629 1 1 3.68629 1 7C1 10.3137 3.68629 13 7 13Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 3.5V7L9.5 8.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            {new Date(task.createdAt).toLocaleDateString('ru-RU', { 
              day: 'numeric', 
              month: 'long',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </span>
        </div>
      </div>
    </div>
  );
};
