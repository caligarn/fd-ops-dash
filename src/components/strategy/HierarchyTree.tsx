import { motion } from 'framer-motion';
import { Target, FolderKanban, CheckSquare, ChevronDown, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useGoalStore } from '../../store/useGoalStore';
import { useProjectStore } from '../../store/useProjectStore';
import { useTaskStore } from '../../store/useTaskStore';
import { StatusBadge } from '../ui/StatusBadge';

export function HierarchyTree() {
  const { goals } = useGoalStore();
  const { projects } = useProjectStore();
  const { tasks } = useTaskStore();

  return (
    <div className="space-y-1">
      {goals.sort((a, b) => a.order - b.order).map((goal) => (
        <GoalNode key={goal.id} goalId={goal.id} goalTitle={goal.title} goalStatus={goal.status} projects={projects} tasks={tasks} />
      ))}
      {goals.length === 0 && (
        <p className="text-fd-gray-600 text-sm retro-mono py-4 text-center">No goals defined yet.</p>
      )}
    </div>
  );
}

function GoalNode({ goalId, goalTitle, goalStatus, projects, tasks }: {
  goalId: string; goalTitle: string; goalStatus: string;
  projects: { id: string; goalId: string; title: string; status: string }[];
  tasks: { id: string; projectId: string; parentTaskId: string | null; title: string; status: string }[];
}) {
  const [expanded, setExpanded] = useState(true);
  const goalProjects = projects.filter((p) => p.goalId === goalId);

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 py-2 px-3 hover:bg-fd-gray-900/50 transition-colors rounded-sm"
      >
        {expanded ? <ChevronDown size={12} className="text-fd-gray-600" /> : <ChevronRight size={12} className="text-fd-gray-600" />}
        <Target size={14} className="text-fd-orange" />
        <span className="retro-heading text-fd-cream text-sm flex-1 text-left">{goalTitle}</span>
        <StatusBadge status={goalStatus} />
      </button>
      {expanded && (
        <div className="ml-5 border-l border-fd-gray-800">
          {goalProjects.map((project) => (
            <ProjectNode key={project.id} project={project} tasks={tasks} />
          ))}
          {goalProjects.length === 0 && (
            <p className="text-fd-gray-700 text-xs retro-mono py-1.5 pl-4">No projects</p>
          )}
        </div>
      )}
    </div>
  );
}

function ProjectNode({ project, tasks }: {
  project: { id: string; title: string; status: string };
  tasks: { id: string; projectId: string; parentTaskId: string | null; title: string; status: string }[];
}) {
  const [expanded, setExpanded] = useState(false);
  const projectTasks = tasks.filter((t) => t.projectId === project.id && t.parentTaskId === null);

  return (
    <div>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 py-1.5 px-4 hover:bg-fd-gray-900/30 transition-colors"
      >
        {expanded ? <ChevronDown size={11} className="text-fd-gray-600" /> : <ChevronRight size={11} className="text-fd-gray-600" />}
        <FolderKanban size={12} className="text-fd-amber" />
        <span className="text-fd-cream text-sm flex-1 text-left">{project.title}</span>
        <StatusBadge status={project.status} />
      </button>
      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="ml-5 border-l border-fd-gray-800/50"
        >
          {projectTasks.map((task) => (
            <div key={task.id} className="flex items-center gap-2 py-1 px-4">
              <CheckSquare size={11} className={task.status === 'done' ? 'text-fd-orange' : 'text-fd-gray-700'} />
              <span className={`text-xs ${task.status === 'done' ? 'line-through text-fd-gray-600' : 'text-fd-cream'}`}>
                {task.title}
              </span>
            </div>
          ))}
          {projectTasks.length === 0 && (
            <p className="text-fd-gray-700 text-xs retro-mono py-1 pl-4">No tasks</p>
          )}
        </motion.div>
      )}
    </div>
  );
}
