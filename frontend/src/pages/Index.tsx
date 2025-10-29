import { useState, useEffect, useMemo } from 'react';
import { Task, TaskStatus, TaskFilter } from '@/types/task';
import { taskApi } from '@/api/taskApi';
import { Button } from '@/components/TaskManager/Button';
import { logout, isAuthed } from '@/auth/auth';
import { Modal } from '@/components/TaskManager/Modal';
import { TaskForm } from '@/components/TaskManager/TaskForm';
import { TaskItem } from '@/components/TaskManager/TaskItem';
import { TaskFilters } from '@/components/TaskManager/TaskFilters';
import { SearchBar } from '@/components/TaskManager/SearchBar';
import { EmptyState } from '@/components/TaskManager/EmptyState';
import { ProgressBar } from '@/components/TaskManager/ProgressBar';
import { StatsCard } from '@/components/TaskManager/StatsCard';

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [filter, setFilter] = useState<TaskFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    (async () => {
      try {
        const data = await taskApi.getTasks();
        setTasks(data);
      } catch (e) {
        console.error('Failed to load tasks from API', e);
        setTasks([]);
      }
    })();
  }, []);

  const handleCreateTask = async (data: {
    title: string;
    description: string;
    status: TaskStatus;
  }) => {
    try {
      const created = await taskApi.createTask(data);
      setTasks(prev => [created, ...prev]);
      setIsModalOpen(false);
    } catch (e) {
      console.error('Failed to create task', e);
    }
  };

  const handleUpdateTask = async (data: {
    title: string;
    description: string;
    status: TaskStatus;
  }) => {
    if (!editingTask) return;
    try {
      const updated = await taskApi.updateTask(editingTask.id, data);
      setTasks(prev => prev.map(t => (t.id === editingTask.id ? updated : t)));
      setEditingTask(undefined);
      setIsModalOpen(false);
    } catch (e) {
      console.error('Failed to update task', e);
    }
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('Вы уверены, что хотите удалить эту задачу?')) return;
    try {
      await taskApi.deleteTask(id);
      setTasks(prev => prev.filter(task => task.id !== id));
    } catch (e) {
      console.error('Failed to delete task', e);
    }
  };

  const handleStatusChange = async (id: string, status: TaskStatus) => {
    try {
      const updated = await taskApi.updateTask(id, { status });
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
    } catch (e) {
      console.error('Failed to change task status', e);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(undefined);
  };

  const filteredTasks = useMemo(() => {
    let result = tasks;

    if (filter !== 'all') {
      result = result.filter(task => task.status === filter);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        task =>
          task.title.toLowerCase().includes(query) ||
          task.description.toLowerCase().includes(query)
      );
    }

    return result;
  }, [tasks, filter, searchQuery]);

  const taskCounts = useMemo(() => {
    return {
      all: tasks.length,
      pending: tasks.filter(t => t.status === 'pending').length,
      in_progress: tasks.filter(t => t.status === 'in_progress').length,
      done: tasks.filter(t => t.status === 'done').length,
    };
  }, [tasks]);

  return (
    <div className="min-h-screen bg-background font-inter">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <header className="mb-10 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-8">
            <div>
              <h1 className="text-5xl font-bold text-white mb-3">Задачи</h1>
              <p className="text-base text-text-secondary">
                Управляйте своими задачами эффективно
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button onClick={() => setIsModalOpen(true)} variant="primary" size="lg">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="mr-2"
                >
                  <path
                    d="M10 4.16669V15.8334M4.16667 10H15.8333"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Новая задача
              </Button>
              {isAuthed() && (
                <Button
                  onClick={() => {
                    logout();
                    window.location.href = '/login';
                  }}
                  variant="ghost"
                >
                  Выйти
                </Button>
              )}
            </div>
          </div>

          {/* Stats */}
          {tasks.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <StatsCard
                label="Всего задач"
                value={tasks.length}
                gradient="bg-gradient-primary"
                icon={
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white"
                  >
                    <path
                      d="M3.33337 5.83329H16.6667M3.33337 10H16.6667M3.33337 14.1666H16.6667"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
              <StatsCard
                label="В процессе"
                value={taskCounts.in_progress}
                gradient="bg-status-in-progress"
                icon={
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white"
                  >
                    <path
                      d="M10 3.33337V10L13.3334 13.3334"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="10"
                      cy="10"
                      r="7.5"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                }
              />
              <StatsCard
                label="Завершено"
                value={taskCounts.done}
                gradient="bg-status-done"
                icon={
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-white"
                  >
                    <path
                      d="M3.33337 10L7.50004 14.1667L16.6667 5.00004"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
            </div>
          )}

          {/* Progress Bar */}
          {tasks.length > 0 && (
            <div className="mb-8">
              <ProgressBar total={tasks.length} completed={taskCounts.done} />
            </div>
          )}

          {/* Search and Filters */}
          <div className="space-y-5">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <TaskFilters
              activeFilter={filter}
              onFilterChange={setFilter}
              taskCounts={taskCounts}
            />
          </div>
        </header>

        {/* Task List */}
        <main>
          {filteredTasks.length === 0 ? (
            <EmptyState
              filter={filter}
              searchQuery={searchQuery}
              onCreateTask={() => setIsModalOpen(true)}
            />
          ) : (
            <div className="space-y-4">
              {filteredTasks.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? 'Редактировать задачу' : 'Новая задача'}
      >
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default Index;
