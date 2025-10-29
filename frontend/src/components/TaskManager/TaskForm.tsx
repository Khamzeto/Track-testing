import { useState, FormEvent } from 'react';
import { Task, TaskStatus } from '@/types/task';
import { Button } from './Button';
import { Input } from './Input';
import { Textarea } from './Textarea';
import { Select } from './Select';

interface TaskFormProps {
  task?: Task;
  onSubmit: (data: { title: string; description: string; status: TaskStatus }) => void;
  onCancel: () => void;
}

export const TaskForm = ({ task, onSubmit, onCancel }: TaskFormProps) => {
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [status, setStatus] = useState<TaskStatus>(task?.status || 'pending');
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

  const validate = () => {
    const newErrors: { title?: string; description?: string } = {};
    
    if (!title.trim()) {
      newErrors.title = 'Заголовок обязателен';
    } else if (title.length > 100) {
      newErrors.title = 'Заголовок слишком длинный (макс. 100 символов)';
    }
    
    if (!description.trim()) {
      newErrors.description = 'Описание обязательно';
    } else if (description.length > 500) {
      newErrors.description = 'Описание слишком длинное (макс. 500 символов)';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ title: title.trim(), description: description.trim(), status });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Заголовок"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Введите заголовок задачи"
        error={errors.title}
        maxLength={100}
        autoFocus
      />
      
      <Textarea
        label="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Опишите задачу подробнее"
        error={errors.description}
        rows={4}
        maxLength={500}
      />
      
      {task && (
        <Select
          label="Статус"
          value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}
        >
          <option value="pending">В ожидании</option>
          <option value="in_progress">В процессе</option>
          <option value="done">Завершено</option>
        </Select>
      )}
      
      <div className="flex items-center gap-2 pt-2">
        <Button type="submit" variant="primary">
          {task ? 'Сохранить' : 'Создать задачу'}
        </Button>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Отмена
        </Button>
      </div>
    </form>
  );
};
