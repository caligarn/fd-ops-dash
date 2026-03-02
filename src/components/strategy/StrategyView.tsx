import { useGoalStore } from '../../store/useGoalStore';
import { useProjectStore } from '../../store/useProjectStore';
import { useTaskStore } from '../../store/useTaskStore';
import { HierarchyTree } from './HierarchyTree';
import { StrategyNotes } from './StrategyNotes';
import { ProgressRing } from '../ui/ProgressRing';

export function StrategyView() {
  const { goals } = useGoalStore();
  const { projects } = useProjectStore();
  const { tasks } = useTaskStore();

  const totalTasks = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === 'done').length;
  const blockedTasks = tasks.filter((t) => t.status === 'blocked').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress').length;
  const overallProgress = totalTasks > 0 ? (doneTasks / totalTasks) * 100 : 0;

  const goalsOnTrack = goals.filter((g) => g.status === 'on-track').length;
  const goalsAtRisk = goals.filter((g) => g.status === 'at-risk' || g.status === 'behind').length;
  const activeProjects = projects.filter((p) => p.status === 'active').length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="retro-heading-lg text-fd-cream">Strategy</h1>
        <p className="retro-subheading text-fd-gray-600 mt-1">
          Big picture view — goals, projects, and progress
        </p>
      </div>

      {/* State of the Union */}
      <div className="retro-card p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-6 bg-gradient-to-b from-fd-orange to-fd-amber" />
          <h2 className="retro-heading text-fd-cream text-base">State of the Union</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          <div className="flex flex-col items-center p-3 bg-fd-gray-900/50 border border-fd-gray-800">
            <ProgressRing progress={overallProgress} size={56} strokeWidth={4} />
            <span className="retro-subheading text-fd-gray-600 text-[0.6rem] mt-2">Overall</span>
          </div>
          <StatBox label="Goals" value={goals.length} accent />
          <StatBox label="On Track" value={goalsOnTrack} />
          <StatBox label="At Risk" value={goalsAtRisk} color={goalsAtRisk > 0 ? 'text-fd-yellow' : undefined} />
          <StatBox label="Projects" value={projects.length} />
          <StatBox label="Active" value={activeProjects} />
        </div>

        <hr className="retro-divider my-4" />

        <div className="grid grid-cols-4 gap-3">
          <MiniStat label="Total Tasks" value={totalTasks} />
          <MiniStat label="Done" value={doneTasks} color="text-fd-green" />
          <MiniStat label="In Progress" value={inProgressTasks} color="text-fd-orange" />
          <MiniStat label="Blocked" value={blockedTasks} color={blockedTasks > 0 ? 'text-fd-red' : undefined} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hierarchy Tree */}
        <div className="retro-card p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-fd-orange to-fd-amber" />
            <h2 className="retro-heading text-fd-cream text-base">Hierarchy</h2>
          </div>
          <HierarchyTree />
        </div>

        {/* Strategy Notes */}
        <div className="retro-card p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-6 bg-gradient-to-b from-fd-orange to-fd-amber" />
            <h2 className="retro-heading text-fd-cream text-base">Strategy Notes</h2>
          </div>
          <StrategyNotes />
        </div>
      </div>
    </div>
  );
}

function StatBox({ label, value, accent, color }: { label: string; value: number; accent?: boolean; color?: string }) {
  return (
    <div className="flex flex-col items-center p-3 bg-fd-gray-900/50 border border-fd-gray-800">
      <span className={`text-2xl font-bold font-display ${color || (accent ? 'text-fd-orange' : 'text-fd-cream')}`}>
        {value}
      </span>
      <span className="retro-subheading text-fd-gray-600 text-[0.6rem] mt-1">{label}</span>
    </div>
  );
}

function MiniStat({ label, value, color }: { label: string; value: number; color?: string }) {
  return (
    <div className="text-center">
      <span className={`text-lg font-bold font-display ${color || 'text-fd-cream'}`}>{value}</span>
      <span className="block retro-mono text-fd-gray-700 text-[0.6rem]">{label}</span>
    </div>
  );
}
