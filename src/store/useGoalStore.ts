import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Goal } from '../types';
import { generateId } from '../utils/id';

interface GoalState {
  goals: Goal[];
  addGoal: (title: string, description: string, year?: number) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  reorderGoals: (ids: string[]) => void;
}

export const useGoalStore = create<GoalState>()(
  persist(
    (set) => ({
      goals: [],
      addGoal: (title, description, year = new Date().getFullYear()) =>
        set((state) => ({
          goals: [
            ...state.goals,
            {
              id: generateId(),
              title,
              description,
              year,
              status: 'on-track',
              order: state.goals.length,
              createdAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            },
          ],
        })),
      updateGoal: (id, updates) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, ...updates, updatedAt: new Date().toISOString() } : g
          ),
        })),
      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),
      reorderGoals: (ids) =>
        set((state) => ({
          goals: ids
            .map((id, index) => {
              const goal = state.goals.find((g) => g.id === id);
              return goal ? { ...goal, order: index } : null;
            })
            .filter(Boolean) as Goal[],
        })),
    }),
    { name: 'fd-ops-goals' }
  )
);
