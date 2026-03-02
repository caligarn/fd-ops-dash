import { Zap } from 'lucide-react';

export function TopBar() {
  const year = new Date().getFullYear();

  return (
    <header className="h-14 bg-fd-dark border-b border-fd-gray-800 flex items-center justify-between px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-fd-orange rounded-sm flex items-center justify-center">
            <Zap size={18} className="text-fd-black" fill="#0A0A0A" />
          </div>
          <div>
            <span className="retro-heading text-fd-cream text-sm tracking-wide">fantastic</span>
            <span className="retro-heading text-fd-orange text-sm">.day</span>
          </div>
        </div>
        <div className="w-px h-6 bg-fd-gray-700 mx-2" />
        <span className="retro-subheading text-fd-gray-600">ops dash</span>
      </div>

      <div className="flex items-center gap-4">
        <span className="retro-mono text-fd-gray-600 text-xs">{year}</span>
        <div className="w-2 h-2 bg-fd-green rounded-full" title="System Active" />
      </div>
    </header>
  );
}
