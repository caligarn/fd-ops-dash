import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task } from '../types';
import { generateId } from '../utils/id';

interface TaskState {
  tasks: Task[];
  addTask: (projectId: string, title: string, parentTaskId?: string | null) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getTasksByProject: (projectId: string) => Task[];
  getSubTasks: (parentTaskId: string) => Task[];
  getRootTasks: (projectId: string) => Task[];
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      addTask: (projectId, title, parentTaskId = null) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: generateId(),
              projectId,
              parentTaskId: parentTaskId ?? null,
              title,
              description: '',
              status: 'not-started',
              priority: 'medium',
              tags: [],
              order: state.tasks.filter(
                (t) => t.projectId === projectId && t.parentTaskId === (parentTaskId ?? null)
              ).length,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
          ),
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id && t.parentTaskId !== id),
        })),
      getTasksByProject: (projectId) =>
        get().tasks.filter((t) => t.projectId === projectId),
      getSubTasks: (parentTaskId) =>
        get().tasks.filter((t) => t.parentTaskId === parentTaskId),
      getRootTasks: (projectId) =>
        get().tasks
          .filter((t) => t.projectId === projectId && t.parentTaskId === null)
          .sort((a, b) => a.order - b.order),
    }),
    { name: 'fd-ops-tasks' }
  )
);
