import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Project } from '../types';
import { generateId } from '../utils/id';

interface ProjectState {
  projects: Project[];
  addProject: (goalId: string, title: string, description: string) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  getProjectsByGoal: (goalId: string) => Project[];
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set, get) => ({
      projects: [],
      addProject: (goalId, title, description) =>
        set((state) => ({
          projects: [
            ...state.projects,
            {
              id: generateId(),
              goalId,
              title,
              description,
              status: 'planning',
              tags: [],
              order: state.projects.filter((p) => p.goalId === goalId).length,
              notes: '',
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),
      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
          ),
        })),
      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        })),
      getProjectsByGoal: (goalId) =>
        get().projects.filter((p) => p.goalId === goalId),
    }),
    { name: 'fd-ops-projects' }
  )
);
