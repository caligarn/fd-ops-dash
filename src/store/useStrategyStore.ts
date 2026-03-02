import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StrategyNote } from '../types';
import { generateId } from '../utils/id';

interface StrategyState {
  notes: StrategyNote[];
  addNote: (content: string, linkedGoalId?: string, linkedProjectId?: string, source?: 'manual' | 'bot') => void;
  updateNote: (id: string, content: string) => void;
  deleteNote: (id: string) => void;
  getNotesByGoal: (goalId: string) => StrategyNote[];
  getNotesByProject: (projectId: string) => StrategyNote[];
}

export const useStrategyStore = create<StrategyState>()(
  persist(
    (set, get) => ({
      notes: [],
      addNote: (content, linkedGoalId, linkedProjectId, source = 'manual') =>
        set((state) => ({
          notes: [
            {
              id: generateId(),
              content,
              linkedGoalId,
              linkedProjectId,
              source,
              createdAt: new Date().toISOString(),
            },
            ...state.notes,
          ],
        })),
      updateNote: (id, content) =>
        set((state) => ({
          notes: state.notes.map((n) => (n.id === id ? { ...n, content } : n)),
        })),
      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        })),
      getNotesByGoal: (goalId) =>
        get().notes.filter((n) => n.linkedGoalId === goalId),
      getNotesByProject: (projectId) =>
        get().notes.filter((n) => n.linkedProjectId === projectId),
    }),
    { name: 'fd-ops-strategy' }
  )
);
