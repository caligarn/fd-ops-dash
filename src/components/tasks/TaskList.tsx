import { useProjectStore } from '../../store/useProjectStore';
import { useTaskStore } from '../../store/useTaskStore';
import { useGoalStore } from '../../store/useGoalStore';
import { useViewStore } from '../../store/useViewStore';
import { TaskItem } from './TaskItem';
import { TaskForm } from './TaskForm';
import { StatusBadge } from '../ui/StatusBadge';

export function TaskList() {
  const { projects } = useProjectStore();
  const { tasks } = useTaskStore();
  const { goals } = useGoalStore();
  const { selectedProjectId, selectProject } = useViewStore();

  const filteredProjects = selectedProjectId
    ? projects.filter((p) => p.id === selectedProjectId)
    : projects;

  const selectedProject = selectedProjectId
    ? projects.find((p) => p.id === selectedProjectId)
    : null;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="retro-heading-lg text-fd-cream">Tasks</h1>
          {selectedProject ? (
            <div className="flex items-center gap-2 mt-1">
              <span className="retro-subheading text-fd-orange text-[0.65rem]">
                {selectedProject.title}
              </span>
              <button
                onClick={() => selectProject(null)}
                className="text-fd-gray-600 hover:text-fd-cream text-xs retro-mono"
              >
                [show all]
              </button>
            </div>
          ) : (
            <p className="retro-subheading text-fd-gray-600 mt-1">
              All tasks across projects
            </p>
          )}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="retro-card p-12 text-center">
          <div className="w-16 h-16 mx-auto mb-4 border border-fd-gray-700 rounded-sm flex items-center justify-center">
            <span className="text-2xl text-fd-gray-700">☐</span>
          </div>
          <h3 className="retro-heading text-fd-gray-600 mb-2">No Tasks Yet</h3>
          <p className="text-fd-gray-700 text-sm">
            Create some projects first, then add tasks to them.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredProjects.map((project) => {
            const rootTasks = tasks
              .filter((t) => t.projectId === project.id && t.parentTaskId === null)
              .sort((a, b) => a.order - b.order);
            const allProjectTasks = tasks.filter((t) => t.projectId === project.id);
            const doneTasks = allProjectTasks.filter((t) => t.status === 'done');
            const progress = allProjectTasks.length > 0
              ? Math.round((doneTasks.length / allProjectTasks.length) * 100)
              : 0;
            const goal = goals.find((g) => g.id === project.goalId);

            return (
              <div key={project.id} className="retro-card">
                <div className="p-4 border-b border-fd-gray-800 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <h3 className="retro-heading text-fd-cream text-sm">{project.title}</h3>
                    <StatusBadge status={project.status} />
                    {goal && (
                      <span className="retro-mono text-fd-burnt text-[0.6rem]">↗ {goal.title}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="retro-mono text-fd-gray-600 text-xs">
                      {doneTasks.length}/{allProjectTasks.length}
                    </span>
                    <div className="w-24 retro-progress">
                      <div className="retro-progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </div>

                <div className="divide-y divide-fd-gray-800/50">
                  {rootTasks.map((task) => (
                    <TaskItem key={task.id} task={task} />
                  ))}
                </div>

                <div className="p-3 border-t border-fd-gray-800">
                  <TaskForm projectId={project.id} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
