import { motion } from 'framer-motion';
import { Pencil, Trash2, ArrowRight, FileText } from 'lucide-react';
import type { Project } from '../../types';
import { StatusBadge } from '../ui/StatusBadge';
import { useGoalStore } from '../../store/useGoalStore';
import { useTaskStore } from '../../store/useTaskStore';
import { useViewStore } from '../../store/useViewStore';

interface ProjectCardProps {
  project: Project;
  index: number;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Project['status']) => void;
}

const statuses: Project['status'][] = ['planning', 'active', 'paused', 'completed', 'archived'];

export function ProjectCard({ project, index, onEdit, onDelete, onStatusChange }: ProjectCardProps) {
  const { goals } = useGoalStore();
  const { tasks } = useTaskStore();
  const { navigateToTasks } = useViewStore();

  const goal = goals.find((g) => g.id === project.goalId);
  const projectTasks = tasks.filter((t) => t.projectId === project.id);
  const doneTasks = projectTasks.filter((t) => t.status === 'done');
  const progress = projectTasks.length > 0 ? (doneTasks.length / projectTasks.length) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
      className="retro-card p-5 group"
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="retro-mono text-fd-gray-700 text-xs">
            P-{String(index + 1).padStart(2, '0')}
          </span>
          <StatusBadge status={project.status} />
        </div>
        {goal && (
          <span className="retro-mono text-fd-burnt text-[0.6rem] truncate max-w-[120px]">
            ↗ {goal.title}
          </span>
        )}
      </div>

      <h3 className="retro-heading text-fd-cream text-base mb-1.5 leading-tight">
        {project.title}
      </h3>

      {project.description && (
        <p className="text-fd-gray-600 text-sm mb-3 leading-relaxed line-clamp-2">
          {project.description}
        </p>
      )}

      <div className="flex items-center gap-3 text-xs text-fd-gray-700 mb-3">
        <span className="retro-mono flex items-center gap-1">
          <FileText size={11} />
          {doneTasks.length}/{projectTasks.length} tasks
        </span>
        {project.tags.length > 0 && (
          <>
            <span>·</span>
            {project.tags.map((tag) => (
              <span key={tag} className="text-fd-orange-light text-[0.6rem] retro-subheading">
                #{tag}
              </span>
            ))}
          </>
        )}
      </div>

      <div className="retro-progress mb-4">
        <div className="retro-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div className="flex items-center justify-between">
        <select
          value={project.status}
          onChange={(e) => onStatusChange(project.id, e.target.value as Project['status'])}
          className="bg-transparent text-fd-gray-600 text-xs retro-mono border border-fd-gray-800 px-2 py-1 outline-none cursor-pointer hover:border-fd-gray-700"
        >
          {statuses.map((s) => (
            <option key={s} value={s} className="bg-fd-dark">{s}</option>
          ))}
        </select>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => navigateToTasks(project.id)}
            className="p-1.5 text-fd-gray-600 hover:text-fd-orange transition-colors"
            title="View tasks"
          >
            <ArrowRight size={14} />
          </button>
          <button
            onClick={() => onEdit(project.id)}
            className="p-1.5 text-fd-gray-600 hover:text-fd-orange transition-colors"
            title="Edit"
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(project.id)}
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
