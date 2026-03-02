export interface Goal {
  id: string;
  title: string;
  description: string;
  year: number;
  status: 'on-track' | 'at-risk' | 'behind' | 'completed';
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  goalId: string;
  title: string;
  description: string;
  status: 'planning' | 'active' | 'paused' | 'completed' | 'archived';
  tags: string[];
  order: number;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  projectId: string;
  parentTaskId: string | null;
  title: string;
  description: string;
  status: 'not-started' | 'in-progress' | 'blocked' | 'done';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  tags: string[];
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface StrategyNote {
  id: string;
  content: string;
  linkedGoalId?: string;
  linkedProjectId?: string;
  source: 'manual' | 'bot';
  createdAt: string;
}

export interface BotMessage {
  id: string;
  role: 'bot' | 'user';
  content: string;
  timestamp: string;
  actions?: BotAction[];
}

export interface BotAction {
  type: 'update-goal' | 'update-project' | 'update-task' | 'add-task' | 'add-note' | 'reorder';
  description: string;
  payload: Record<string, unknown>;
  applied: boolean;
}

export type ViewType = 'goals' | 'projects' | 'tasks' | 'strategy';
