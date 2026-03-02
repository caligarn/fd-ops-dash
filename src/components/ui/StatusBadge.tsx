interface StatusBadgeProps {
  status: string;
  label?: string;
}

const statusMap: Record<string, string> = {
  'on-track': 'status-on-track',
  'at-risk': 'status-at-risk',
  'behind': 'status-behind',
  'completed': 'status-completed',
  'planning': 'status-planning',
  'active': 'status-active',
  'paused': 'status-paused',
  'archived': 'status-paused',
  'not-started': 'status-paused',
  'in-progress': 'status-active',
  'blocked': 'status-behind',
  'done': 'status-completed',
};

const statusLabels: Record<string, string> = {
  'on-track': 'On Track',
  'at-risk': 'At Risk',
  'behind': 'Behind',
  'completed': 'Completed',
  'planning': 'Planning',
  'active': 'Active',
  'paused': 'Paused',
  'archived': 'Archived',
  'not-started': 'Not Started',
  'in-progress': 'In Progress',
  'blocked': 'Blocked',
  'done': 'Done',
};

const statusDots: Record<string, string> = {
  'on-track': 'bg-fd-green',
  'at-risk': 'bg-fd-yellow',
  'behind': 'bg-fd-red',
  'completed': 'bg-fd-orange',
  'planning': 'bg-[#8888FF]',
  'active': 'bg-fd-orange',
  'paused': 'bg-fd-gray-600',
  'archived': 'bg-fd-gray-600',
  'not-started': 'bg-fd-gray-600',
  'in-progress': 'bg-fd-orange',
  'blocked': 'bg-fd-red',
  'done': 'bg-fd-orange',
};

export function StatusBadge({ status, label }: StatusBadgeProps) {
  return (
    <span className={`status-badge ${statusMap[status] || 'status-paused'}`}>
      <span className={`inline-block w-1.5 h-1.5 rounded-full ${statusDots[status] || 'bg-fd-gray-600'}`} />
      {label || statusLabels[status] || status}
    </span>
  );
}
