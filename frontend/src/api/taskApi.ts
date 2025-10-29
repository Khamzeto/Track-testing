import { Task, TaskStatus } from '@/types/task';

import { getToken } from '@/auth/auth';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const ENV_TOKEN = import.meta.env.VITE_API_TOKEN as string | undefined;

function authHeaders() {
  const token = getToken() || ENV_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
}

type BackendTask = {
  id: number;
  title: string;
  description?: string | null;
  status: TaskStatus;
  created_at: string; // ISO
};

function fromBackend(t: BackendTask): Task {
  return {
    id: String(t.id),
    title: t.title,
    description: t.description ?? '',
    status: t.status,
    createdAt: new Date(t.created_at).getTime(),
    updatedAt: new Date(t.created_at).getTime(),
  };
}

export const taskApi = {
  async getTasks(status?: TaskStatus): Promise<Task[]> {
    const url = new URL('/tasks/', API_URL);
    if (status) url.searchParams.set('status', status);
    const res = await fetch(url.toString(), { headers: { ...authHeaders() } });
    if (!res.ok) throw new Error('Failed to fetch tasks');
    const data: BackendTask[] = await res.json();
    return data.map(fromBackend).sort((a, b) => b.createdAt - a.createdAt);
  },

  async createTask(payload: {
    title: string;
    description?: string;
    status?: TaskStatus;
  }): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({
        title: payload.title,
        description: payload.description ?? null,
        status: payload.status ?? 'pending',
      }),
    });
    if (!res.ok) throw new Error('Failed to create task');
    const data: BackendTask = await res.json();
    return fromBackend(data);
  },

  async updateTask(
    id: string | number,
    updates: Partial<Pick<Task, 'title' | 'description' | 'status'>>
  ): Promise<Task> {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...authHeaders() },
      body: JSON.stringify({
        title: updates.title,
        description: updates.description,
        status: updates.status,
      }),
    });
    if (!res.ok) throw new Error('Failed to update task');
    const data: BackendTask = await res.json();
    return fromBackend(data);
  },

  async deleteTask(id: string | number): Promise<void> {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: { ...authHeaders() },
    });
    if (!res.ok) throw new Error('Failed to delete task');
  },
};
