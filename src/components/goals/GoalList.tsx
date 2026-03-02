import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useGoalStore } from '../../store/useGoalStore';
import { GoalCard } from './GoalCard';
import { GoalForm } from './GoalForm';

export function GoalList() {
  const { goals, updateGoal, deleteGoal } = useGoalStore();
  const [showForm, setShowForm] = useState(false);
  const [editGoalId, setEditGoalId] = useState<string | null>(null);

  const sortedGoals = [...goals].sort((a, b) => a.order - b.order);

  const handleEdit = (id: string) => {
    setEditGoalId(id);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditGoalId(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="retro-heading-lg text-fd-cream">
            {new Date().getFullYear()} Goals
          </h1>
          <p className="retro-subheading text-fd-gray-600 mt-1">
            High-level objectives driving everything forward
          </p>
        </div>
        <button onClick={() => setShowForm(true)} className="retro-btn-filled flex items-center gap-2">
          <Plus size={14} />
          Add Goal
        </button>
      </div>

      {sortedGoals.length === 0 ? (
        <div className="retro-card p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 border border-fd-gray-700 rounded-sm flex items-center justify-center">
            <span className="text-2xl text-fd-gray-700">◎</span>
          </div>
          <h3 className="retro-heading text-fd-gray-600 mb-2">No Goals Yet</h3>
          <p className="text-fd-gray-700 text-sm mb-4">
            Start by defining your high-level goals for the year.
          </p>
          <button onClick={() => setShowForm(true)} className="retro-btn">
            Create Your First Goal
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sortedGoals.map((goal, index) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              index={index}
              onEdit={handleEdit}
              onDelete={deleteGoal}
              onStatusChange={(id, status) => updateGoal(id, { status })}
            />
          ))}
        </div>
      )}

      <GoalForm isOpen={showForm} onClose={handleClose} editGoalId={editGoalId} />
    </div>
  );
}
