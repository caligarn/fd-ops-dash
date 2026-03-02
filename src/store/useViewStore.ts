import { create } from 'zustand';
import type { ViewType } from '../types';

interface ViewState {
  activeView: ViewType;
  selectedGoalId: string | null;
  selectedProjectId: string | null;
  setView: (view: ViewType) => void;
  selectGoal: (id: string | null) => void;
  selectProject: (id: string | null) => void;
  navigateToProject: (projectId: string) => void;
  navigateToTasks: (projectId: string) => void;
}

export const useViewStore = create<ViewState>((set) => ({
  activeView: 'goals',
  selectedGoalId: null,
  selectedProjectId: null,
  setView: (view) => set({ activeView: view }),
  selectGoal: (id) => set({ selectedGoalId: id }),
  selectProject: (id) => set({ selectedProjectId: id }),
  navigateToProject: (projectId) =>
    set({ activeView: 'projects', selectedProjectId: projectId }),
  navigateToTasks: (projectId) =>
    set({ activeView: 'tasks', selectedProjectId: projectId }),
}));
