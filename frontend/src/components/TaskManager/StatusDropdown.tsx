import { useState, useRef, useEffect } from 'react';
import { TaskStatus } from '@/types/task';

interface StatusDropdownProps {
  currentStatus: TaskStatus;
  onChange: (status: TaskStatus) => void;
}

const statusConfig = {
  pending: {
    label: 'В ожидании',
    className: 'bg-status-pending-bg text-status-pending border-status-pending',
    dotColor: 'bg-status-pending',
  },
  in_progress: {
    label: 'В процессе',
    className: 'bg-status-in-progress-bg text-status-in-progress border-status-in-progress',
    dotColor: 'bg-status-in-progress',
  },
  done: {
    label: 'Завершено',
    className: 'bg-status-done-bg text-status-done border-status-done',
    dotColor: 'bg-status-done',
  },
};

const allStatuses: TaskStatus[] = ['pending', 'in_progress', 'done'];

export const StatusDropdown = ({ currentStatus, onChange }: StatusDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const current = statusConfig[currentStatus];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleStatusChange = (status: TaskStatus) => {
    onChange(status);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium
          border transition-all duration-fast
          hover:scale-105 active:scale-95
          ${current.className}
        `}
      >
        <span className={`w-2 h-2 rounded-full ${current.dotColor}`} />
        {current.label}
        <svg 
          width="12" 
          height="12" 
          viewBox="0 0 12 12" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-transform duration-fast ${isOpen ? 'rotate-180' : ''}`}
        >
          <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-background border border-border rounded-xl overflow-hidden z-50 min-w-[160px] animate-scale-in">
          {allStatuses.map((status) => {
            const config = statusConfig[status];
            const isActive = status === currentStatus;
            
            return (
              <button
                key={status}
                onClick={() => handleStatusChange(status)}
                className={`
                  w-full flex items-center gap-2 px-3 py-2 text-sm
                  transition-colors duration-fast
                  ${isActive 
                    ? 'bg-surface text-text-primary font-medium' 
                    : 'text-text-secondary hover:bg-surface hover:text-text-primary'
                  }
                `}
              >
                <span className={`w-2 h-2 rounded-full ${config.dotColor}`} />
                {config.label}
                {isActive && (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-auto">
                    <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
