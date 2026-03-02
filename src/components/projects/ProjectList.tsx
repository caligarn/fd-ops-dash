import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useProjectStore } from '../../store/useProjectStore';
import { useGoalStore } from '../../store/useGoalStore';
import { useViewStore } from '../../store/useViewStore';
import { ProjectCard } from './ProjectCard';
import { ProjectForm } from './ProjectForm';

export function ProjectList() {
  const { projects, updateProject, deleteProject } = useProjectStore();
  const { goals } = useGoalStore();
  const { selectedGoalId, selectGoal } = useViewStore();
  const [showForm, setShowForm] = useState(false);
  const [editProjectId, setEditProjectId] = useState<string | null>(null);

  const filteredProjects = selectedGoalId
    ? projects.filter((p) => p.goalId === selectedGoalId)
    : projects;
  const sortedProjects = [...filteredProjects].sort((a, b) => a.order - b.order);

  const handleEdit = (id: string) => {
    setEditProjectId(id);
    setShowForm(true);
  };

  const handleClose = () => {
    setShowForm(false);
    setEditProjectId(null);
  };

  const selectedGoal = selectedGoalId ? goals.find((g) => g.id === selectedGoalId) : null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="retro-heading-lg text-fd-cream">Projects</h1>
          {selectedGoal ? (
            <div className="flex items-center gap-2 mt-1">
              <span className="retro-subheading text-fd-orange text-[0.65rem]">
                Filtered: {selectedGoal.title}
              </span>
              <button
                onClick={() => selectGoal(null)}
                className="text-fd-gray-600 hover:text-fd-cream text-xs retro-mono"
              >
                [show all]
              </button>
            </div>
          ) : (
            <p className="retro-subheading text-fd-gray-600 mt-1">
              Major initiatives and deliverables
            </p>
          )}
        </div>
        <button onClick={() => setShowForm(true)} className="retro-btn-filled flex items-center gap-2">
          <Plus size={14} />
          Add Project
        </button>
      </div>

      {sortedProjects.length === 0 ? (
        <div className="retro-card p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 border border-fd-gray-700 rounded-sm flex items-center justify-center">
            <span className="text-2xl text-fd-gray-700">▤</span>
          </div>
          <h3 className="retro-heading text-fd-gray-600 mb-2">No Projects Yet</h3>
          <p className="text-fd-gray-700 text-sm mb-4">
            {goals.length === 0
              ? 'Create some goals first, then add projects to drive them forward.'
              : 'Add projects to break your goals into actionable initiatives.'}
          </p>
          {goals.length > 0 && (
            <button onClick={() => setShowForm(true)} className="retro-btn">
              Create Your First Project
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sortedProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onEdit={handleEdit}
              onDelete={deleteProject}
              onStatusChange={(id, status) => updateProject(id, { status })}
            />
          ))}
        </div>
      )}

      <ProjectForm
        isOpen={showForm}
        onClose={handleClose}
        defaultGoalId={selectedGoalId}
        editProjectId={editProjectId}
      />
    </div>
  );
}
