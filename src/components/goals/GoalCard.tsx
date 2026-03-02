import { motion } from 'framer-motion';
import { Pencil, Trash2, ArrowRight } from 'lucide-react';
import type { Goal } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { ProgressRing } from '../ui/ProgressRing';
import { useProjectStore } from '../../store/useProjectStore';
import { useTaskStore } from '../../store/useTaskStore';
import { useViewStore } from '../../store/useViewStore';

interface GoalCardProps {
  goal: Goal;
  index: number;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Goal['status']) => void;
}

const statuses: Goal['status'][] = ['on-track', 'at-risk', 'behind', 'completed'];

export function GoalCard({ goal, index, onEdit, onDelete, onStatusChange }: GoalCardProps) {
  const { projects } = useProjectStore();
  const { tasks } = useTaskStore();
  const { setView, selectGoal } = useViewStore();

  const goalProjects = projects.filter((p) => p.goalId === goal.id);
  const goalTasks = tasks.filter((t) =>
    goalProjects.some((p) => p.id === t.projectId)
  );
  const doneTasks = goalTasks.filter((t) => t.status === 'done');
  const progress = goalTasks.length > 0 ? (doneTasks.length / goalTasks.length) * 100 : 0;

  const handleViewProjects = () => {
    selectGoal(goal.id);
    setView('projects');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.3 }}
      className="retro-card p-5 group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="retro-mono text-fd-gray-700 text-xs">
            {String(index + 1).padStart(2, '0')}
          </span>
          <StatusBadge status={goal.status} />
        </div>
        <ProgressRing progress={progress} size={42} />
      </div>

      <h3 className="retro-heading text-fd-cream text-lg mb-2 leading-tight">
        {goal.title}
      </h3>

      {goal.description && (
        <p className="text-fd-gray-600 text-sm mb-4 leading-relaxed line-clamp-2">
          {goal.description}
        </p>
      )}

      <div className="flex items-center gap-3 text-xs text-fd-gray-700 mb-4">
        <span className="retro-mono">{goalProjects.length} project{goalProjects.length !== 1 ? 's' : ''}</span>
        <span>·</span>
        <span className="retro-mono">{doneTasks.length}/{goalTasks.length} tasks</span>
      </div>

      <div className="retro-progress mb-4">
        <div className="retro-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <select
          value={goal.status}
          onChange={(e) => onStatusChange(goal.id, e.target.value as Goal['status'])}
          className="bg-transparent text-fd-gray-600 text-xs retro-mono border border-fd-gray-800 px-2 py-1 outline-none cursor-pointer hover:border-fd-gray-700"
        >
          {statuses.map((s) => (
            <option key={s} value={s} className="bg-fd-dark">
              {s.replace('-', ' ')}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleViewProjects}
            className="p-1.5 text-fd-gray-600 hover:text-fd-orange transition-colors"
            title="View projects"
          >
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => onEdit(goal.id)}
            className="p-1.5 text-fd-gray-600 hover:text-fd-orange transition-colors"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(goal.id)}
            className="p-1.5 text-fd-gray-600 hover:text-fd-red transition-colors"
            title="Delete"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
