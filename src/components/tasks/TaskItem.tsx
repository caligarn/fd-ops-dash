import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ChevronDown, Pencil, Trash2, Check, X } from 'lucide-react';
import type { Task } from '../../types';
import { useTaskStore } from '../../store/useTaskStore';
import { StatusBadge } from '../ui/StatusBadge';
import { TaskForm } from './TaskForm';

interface TaskItemProps {
  task: Task;
  depth?: number;
}

const statuses: Task['status'][] = ['not-started', 'in-progress', 'blocked', 'done'];
const priorities: Task['priority'][] = ['low', 'medium', 'high', 'urgent'];

const priorityColors: Record<Task['priority'], string> = {
  low: 'border-l-fd-gray-700',
  medium: 'border-l-fd-amber',
  high: 'border-l-fd-orange',
  urgent: 'border-l-fd-red',
};

export function TaskItem({ task, depth = 0 }: TaskItemProps) {
  const { tasks, updateTask, deleteTask } = useTaskStore();
  const [isExpanded, setIsExpanded] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const subTasks = tasks.filter((t) => t.parentTaskId === task.id).sort((a, b) => a.order - b.order);
  const hasSubTasks = subTasks.length > 0;
  const isDone = task.status === 'done';

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      updateTask(task.id, { title: editTitle });
    }
    setIsEditing(false);
  };

  return (
    <div className="group/task">
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className={`flex items-center gap-2 py-2 px-3 hover:bg-fd-gray-900/50 transition-colors border-l-2 ${priorityColors[task.priority]}`}
        style={{ paddingLeft: `${depth * 24 + 12}px` }}
      >
        {hasSubTasks ? (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-fd-gray-600 hover:text-fd-orange transition-colors flex-shrink-0"
          >
            {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
        ) : (
          <span className="w-3.5 flex-shrink-0" />
        )}

        <button
          onClick={() =>
            updateTask(task.id, { status: isDone ? 'not-started' : 'done' })
          }
          className={`w-4 h-4 border flex-shrink-0 flex items-center justify-center transition-all ${
            isDone
              ? 'bg-fd-orange border-fd-orange'
              : 'border-fd-gray-700 hover:border-fd-orange'
          }`}
        >
          {isDone && <Check size={10} className="text-fd-black" />}
        </button>

        {isEditing ? (
          <div className="flex-1 flex items-center gap-2">
            <input
              className="retro-input text-sm py-0.5"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSaveEdit();
                if (e.key === 'Escape') setIsEditing(false);
              }}
              autoFocus
            />
            <button onClick={handleSaveEdit} className="text-fd-green">
              <Check size={14} />
            </button>
            <button onClick={() => setIsEditing(false)} className="text-fd-gray-600">
              <X size={14} />
            </button>
          </div>
        ) : (
          <span
            className={`flex-1 text-sm cursor-pointer ${
              isDone ? 'line-through text-fd-gray-600' : 'text-fd-cream'
            }`}
            onDoubleClick={() => {
              setIsEditing(true);
              setEditTitle(task.title);
            }}
          >
            {task.title}
          </span>
        )}

        <div className="flex items-center gap-2 opacity-0 group-hover/task:opacity-100 transition-opacity">
          <select
            value={task.status}
            onChange={(e) => updateTask(task.id, { status: e.target.value as Task['status'] })}
            className="bg-transparent text-fd-gray-600 text-[0.6rem] retro-mono border border-fd-gray-800 px-1 py-0.5 outline-none cursor-pointer"
            onClick={(e) => e.stopPropagation()}
          >
            {statuses.map((s) => (
              <option key={s} value={s} className="bg-fd-dark">{s}</option>
            ))}
          </select>

          <select
            value={task.priority}
            onChange={(e) => updateTask(task.id, { priority: e.target.value as Task['priority'] })}
            className="bg-transparent text-fd-gray-600 text-[0.6rem] retro-mono border border-fd-gray-800 px-1 py-0.5 outline-none cursor-pointer"
            onClick={(e) => e.stopPropagation()}
          >
            {priorities.map((p) => (
              <option key={p} value={p} className="bg-fd-dark">{p}</option>
            ))}
          </select>

          <button
            onClick={() => {
              setIsEditing(true);
              setEditTitle(task.title);
            }}
            className="p-1 text-fd-gray-600 hover:text-fd-orange transition-colors"
          >
            <Pencil size={12} />
          </button>
          <button
            onClick={() => deleteTask(task.id)}
            className="p-1 text-fd-gray-600 hover:text-fd-red transition-colors"
          >
            <Trash2 size={12} />
          </button>
        </div>

        {!isEditing && (
          <StatusBadge status={task.status} />
        )}
      </motion.div>

      {hasSubTasks && isExpanded && (
        <div>
          {subTasks.map((subTask) => (
            <TaskItem key={subTask.id} task={subTask} depth={depth + 1} />
          ))}
        </div>
      )}

      {isExpanded && (
        <div style={{ paddingLeft: `${(depth + 1) * 24 + 12}px` }} className="py-1">
          <TaskForm projectId={task.projectId} parentTaskId={task.id} />
        </div>
      )}
    </div>
  );
}
