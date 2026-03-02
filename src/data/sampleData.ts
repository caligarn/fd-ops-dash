import { useGoalStore } from '../store/useGoalStore';
import { useProjectStore } from '../store/useProjectStore';
import { useTaskStore } from '../store/useTaskStore';
import { useStrategyStore } from '../store/useStrategyStore';

export function loadSampleData() {
  const goalStore = useGoalStore.getState();
  const projectStore = useProjectStore.getState();
  const taskStore = useTaskStore.getState();
  const strategyStore = useStrategyStore.getState();

  // Only load if empty
  if (goalStore.goals.length > 0) return;

  // Goals
  goalStore.addGoal('Scale Revenue to $2M ARR', 'Hit $2M in annual recurring revenue through new product lines and expansion of existing customer base.');
  goalStore.addGoal('Launch AI Product Suite', 'Build and ship our AI-powered tools to market. Establish Fantastic Day as a leader in AI innovation.');
  goalStore.addGoal('Build World-Class Team', 'Recruit and retain top talent. Create a culture of innovation, creativity, and excellence.');

  const goals = useGoalStore.getState().goals;
  goalStore.updateGoal(goals[0].id, { status: 'on-track' });
  goalStore.updateGoal(goals[1].id, { status: 'at-risk' });
  goalStore.updateGoal(goals[2].id, { status: 'on-track' });

  // Projects for Goal 1 (Revenue)
  projectStore.addProject(goals[0].id, 'Enterprise Sales Pipeline', 'Build out enterprise sales motion with dedicated SDR team and CRM automation.');
  projectStore.addProject(goals[0].id, 'Product-Led Growth Engine', 'Implement self-serve signup, onboarding, and upgrade flows.');

  // Projects for Goal 2 (AI)
  projectStore.addProject(goals[1].id, 'AI Strategy Assistant', 'Build the conversational AI tool for business strategy and decision-making.');
  projectStore.addProject(goals[1].id, 'Creative AI Studio', 'Visual and content generation platform for creative teams.');

  // Projects for Goal 3 (Team)
  projectStore.addProject(goals[2].id, 'Hiring Sprint Q1-Q2', 'Recruit 5 senior engineers, 2 designers, and 1 product lead.');
  projectStore.addProject(goals[2].id, 'Culture & Ops Playbook', 'Document processes, values, and rituals that define how we work.');

  const projects = useProjectStore.getState().projects;
  projectStore.updateProject(projects[0].id, { status: 'active', tags: ['sales', 'revenue'] });
  projectStore.updateProject(projects[1].id, { status: 'planning', tags: ['product', 'growth'] });
  projectStore.updateProject(projects[2].id, { status: 'active', tags: ['ai', 'product'] });
  projectStore.updateProject(projects[3].id, { status: 'planning', tags: ['ai', 'creative'] });
  projectStore.updateProject(projects[4].id, { status: 'active', tags: ['hiring', 'team'] });
  projectStore.updateProject(projects[5].id, { status: 'active', tags: ['ops', 'culture'] });

  // Tasks for Enterprise Sales
  taskStore.addTask(projects[0].id, 'Set up CRM and sales automation');
  taskStore.addTask(projects[0].id, 'Hire 2 SDRs');
  taskStore.addTask(projects[0].id, 'Build enterprise pitch deck');
  taskStore.addTask(projects[0].id, 'Launch outbound email campaigns');

  const salesTasks = useTaskStore.getState().tasks.filter(t => t.projectId === projects[0].id);
  taskStore.updateTask(salesTasks[0].id, { status: 'done', priority: 'high' });
  taskStore.updateTask(salesTasks[1].id, { status: 'in-progress', priority: 'urgent' });
  taskStore.updateTask(salesTasks[2].id, { status: 'done', priority: 'high' });
  taskStore.updateTask(salesTasks[3].id, { status: 'not-started', priority: 'medium' });

  // Sub-tasks for "Hire 2 SDRs"
  taskStore.addTask(projects[0].id, 'Write job description', salesTasks[1].id);
  taskStore.addTask(projects[0].id, 'Post on LinkedIn & AngelList', salesTasks[1].id);
  taskStore.addTask(projects[0].id, 'Screen candidates (10+)', salesTasks[1].id);
  taskStore.addTask(projects[0].id, 'Final interviews', salesTasks[1].id);

  const hireSubs = useTaskStore.getState().tasks.filter(t => t.parentTaskId === salesTasks[1].id);
  taskStore.updateTask(hireSubs[0].id, { status: 'done' });
  taskStore.updateTask(hireSubs[1].id, { status: 'done' });
  taskStore.updateTask(hireSubs[2].id, { status: 'in-progress' });

  // Tasks for AI Strategy Assistant
  taskStore.addTask(projects[2].id, 'Define product requirements');
  taskStore.addTask(projects[2].id, 'Design conversation flows');
  taskStore.addTask(projects[2].id, 'Build prototype');
  taskStore.addTask(projects[2].id, 'User testing with 5 beta customers');
  taskStore.addTask(projects[2].id, 'Production deployment');

  const aiTasks = useTaskStore.getState().tasks.filter(t => t.projectId === projects[2].id && t.parentTaskId === null);
  taskStore.updateTask(aiTasks[0].id, { status: 'done', priority: 'high' });
  taskStore.updateTask(aiTasks[1].id, { status: 'in-progress', priority: 'high' });
  taskStore.updateTask(aiTasks[2].id, { status: 'blocked', priority: 'urgent' });
  taskStore.updateTask(aiTasks[3].id, { status: 'not-started', priority: 'medium' });
  taskStore.updateTask(aiTasks[4].id, { status: 'not-started', priority: 'medium' });

  // Tasks for Hiring Sprint
  taskStore.addTask(projects[4].id, 'Define role profiles for all positions');
  taskStore.addTask(projects[4].id, 'Set up recruiting pipeline');
  taskStore.addTask(projects[4].id, 'Launch employer brand campaign');
  taskStore.addTask(projects[4].id, 'Conduct first round of interviews');

  const hiringTasks = useTaskStore.getState().tasks.filter(t => t.projectId === projects[4].id && t.parentTaskId === null);
  taskStore.updateTask(hiringTasks[0].id, { status: 'done', priority: 'high' });
  taskStore.updateTask(hiringTasks[1].id, { status: 'done', priority: 'high' });
  taskStore.updateTask(hiringTasks[2].id, { status: 'in-progress', priority: 'medium' });

  // Tasks for Culture Playbook
  taskStore.addTask(projects[5].id, 'Document core values');
  taskStore.addTask(projects[5].id, 'Create onboarding guide');
  taskStore.addTask(projects[5].id, 'Set up weekly rituals');

  const cultureTasks = useTaskStore.getState().tasks.filter(t => t.projectId === projects[5].id && t.parentTaskId === null);
  taskStore.updateTask(cultureTasks[0].id, { status: 'done' });
  taskStore.updateTask(cultureTasks[1].id, { status: 'in-progress' });

  // Strategy notes
  strategyStore.addNote('Revenue growth is tracking well but we need to accelerate enterprise deals to hit $2M by EOY.', goals[0].id);
  strategyStore.addNote('AI product prototype is blocked pending API integration decisions. Need to resolve architecture choices this week.', goals[1].id, projects[2].id);
  strategyStore.addNote('Team morale is high. The new hiring pipeline is yielding quality candidates.', goals[2].id);
  strategyStore.addNote('Consider pivoting Creative AI Studio from B2B to B2C based on market research findings.', goals[1].id, projects[3].id, 'bot');
}
