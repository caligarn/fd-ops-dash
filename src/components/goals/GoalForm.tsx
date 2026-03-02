import { useState } from 'react';
import { useGoalStore } from '../../store/useGoalStore';
import { Modal } from '../ui/Modal';

interface GoalFormProps {
  isOpen: boolean;
  onClose: () => void;
  editGoalId?: string | null;
}

export function GoalForm({ isOpen, onClose, editGoalId }: GoalFormProps) {
  const { goals, addGoal, updateGoal } = useGoalStore();
  const editGoal = editGoalId ? goals.find((g) => g.id === editGoalId) : null;

  const [title, setTitle] = useState(editGoal?.title || '');
  const [description, setDescription] = useState(editGoal?.description || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editGoal) {
      updateGoal(editGoal.id, { title, description });
    } else {
      addGoal(title, description);
    }
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={editGoal ? 'Edit Goal' : 'New Goal'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="retro-subheading text-fd-gray-600 block mb-1.5">Title</label>
          <input
            className="retro-input"
            placeholder="e.g., Scale revenue to $1M ARR"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
          />
        </div>
        <div>
          <label className="retro-subheading text-fd-gray-600 block mb-1.5">Description</label>
          <textarea
            className="retro-textarea"
            placeholder="What does achieving this goal look like?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="retro-btn-filled flex-1">
            {editGoal ? 'Update' : 'Add Goal'}
          </button>
          <button type="button" onClick={onClose} className="retro-btn-ghost">
            Cancel
          </button>
        </div>
      </form>
    </Modal>
  );
}
