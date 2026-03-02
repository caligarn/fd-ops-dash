import { useState } from 'react';
import { useProjectStore } from '../../store/useProjectStore';
import { useGoalStore } from '../../store/useGoalStore';
import { Modal } from '../ui/Modal';

interface ProjectFormProps {
  isOpen: boolean;
  onClose: () => void;
  defaultGoalId?: string | null;
  editProjectId?: string | null;
}

export function ProjectForm({ isOpen, onClose, defaultGoalId, editProjectId }: ProjectFormProps) {
  const { goals } = useGoalStore();
  const { projects, addProject, updateProject } = useProjectStore();
  const editProject = editProjectId ? projects.find((p) => p.id === editProjectId) : null;

  const [title, setTitle] = useState(editProject?.title || '');
  const [description, setDescription] = useState(editProject?.description || '');
  const [goalId, setGoalId] = useState(editProject?.goalId || defaultGoalId || goals[0]?.id || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !goalId) return;

    if (editProject) {
      updateProject(editProject.id, { title, description, goalId });
    } else {
      addProject(goalId, title, description);
    }
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editProject ? 'Edit Project' : 'New Project'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="retro-subheading text-fd-gray-600 block mb-1.5">Goal</label>
          <select
            value={goalId}
            onChange={(e) => setGoalId(e.target.value)}
            className="retro-input cursor-pointer"
          >
            <option value="" className="bg-fd-dark">Select a goal...</option>
            {goals.map((g) => (
              <option key={g.id} value={g.id} className="bg-fd-dark">{g.title}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="retro-subheading text-fd-gray-600 block mb-1.5">Title</label>
          <input
            className="retro-input"
            placeholder="e.g., Launch new product line"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        </div>
        <div>
          <label className="retro-subheading text-fd-gray-600 block mb-1.5">Description</label>
          <textarea
            className="retro-textarea"
            placeholder="What's this project about?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="retro-btn-filled flex-1">
            {editProject ? 'Update' : 'Add Project'}
          </button>
          <button type="button" onClick={onClose} className="retro-btn-ghost">
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
