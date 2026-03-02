import { Target, FolderKanban, ListChecks, Map } from 'lucide-react';
import { useViewStore } from '../../store/useViewStore';
import type { ViewType } from '../../types';

const navItems: { view: ViewType; label: string; icon: typeof Target }[] = [
  { view: 'goals', label: 'Goals', icon: Target },
  { view: 'projects', label: 'Projects', icon: FolderKanban },
  { view: 'tasks', label: 'Tasks', icon: ListChecks },
  { view: 'strategy', label: 'Strategy', icon: Map },
];

export function Sidebar() {
  const { activeView, setView } = useViewStore();

  return (
    <aside className="w-52 bg-fd-dark border-r border-fd-gray-800 flex flex-col flex-shrink-0">
      <nav className="flex-1 py-4">
        <div className="px-4 mb-4">
          <span className="retro-subheading text-fd-gray-600 text-[0.6rem]">Navigation</span>
        </div>
        {navItems.map(({ view, label, icon: Icon }) => {
          const isActive = activeView === view;
          return (
            <button
              key={view}
              onClick={() => setView(view)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-all duration-150 ${
                isActive
                  ? 'bg-fd-gray-900 text-fd-orange border-r-2 border-fd-orange'
                  : 'text-fd-gray-600 hover:text-fd-cream hover:bg-fd-gray-900/50'
              }`}
            >
              <Icon size={16} />
              <span className="retro-subheading text-[0.7rem]">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-fd-gray-800">
        <div className="halftone-pattern w-full h-8 rounded-sm" />
        <p className="retro-mono text-fd-gray-700 text-[0.6rem] mt-2 text-center">
          v1.0 — FD OPS
        </p>
      </div>
    </aside>
  );
}
