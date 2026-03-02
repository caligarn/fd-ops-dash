import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useTaskStore } from '../../store/useTaskStore';

interface TaskFormProps {
  projectId: string;
  parentTaskId?: string | null;
  onAdded?: () => void;
}

export function TaskForm({ projectId, parentTaskId = null, onAdded }: TaskFormProps) {
  const { addTask } = useTaskStore();
  const [title, setTitle] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(projectId, title, parentTaskId);
    setTitle('');
    setIsExpanded(false);
    onAdded?.();
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="flex items-center gap-2 text-fd-gray-600 hover:text-fd-orange text-sm transition-colors py-1.5"
      >
        <Plus size={14} />
        <span className="retro-subheading text-[0.65rem]">
          {parentTaskId ? 'Add sub-task' : 'Add task'}
        </span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 py-1">
      <input
        className="retro-input text-sm py-1.5"
        placeholder={parentTaskId ? 'Sub-task title...' : 'Task title...'}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
        onBlur={() => !title && setIsExpanded(false)}
        onKeyDown={(e) => e.key === 'Escape' && setIsExpanded(false)}
      />
      <button type="submit" className="retro-btn-filled text-xs py-1.5 px-3 whitespace-nowrap">
        Add
      </button>
    </form>
  );
}
