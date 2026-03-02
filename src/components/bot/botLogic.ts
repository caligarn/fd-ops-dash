import type { Goal, Project, Task, BotAction } from '../../types';

interface DashboardState {
  goals: Goal[];
  projects: Project[];
  tasks: Task[];
}

interface BotResponse {
  message: string;
  actions?: BotAction[];
}

export function generateBotResponse(userMessage: string, state: DashboardState): BotResponse {
  const msg = userMessage.toLowerCase();

  // Reprioritize goals
  if (msg.includes('reprioritize') || msg.includes('reorder') || msg.includes('priority')) {
    const goalNames = state.goals.map((g) => g.title).join(', ');
    return {
      message: `I see your current goals are: ${goalNames || 'none yet'}. Which goal should be the top priority? You can tell me the new order or which one to move up.`,
    };
  }

  // Goal status changes
  if (msg.includes('behind') || msg.includes('falling behind') || msg.includes('struggling')) {
    const activeGoals = state.goals.filter((g) => g.status === 'on-track');
    if (activeGoals.length > 0) {
      return {
        message: `Sorry to hear that. Which goal is falling behind? I can mark it as "at risk" so we can track it more closely.`,
        actions: activeGoals.map((g) => ({
          type: 'update-goal' as const,
          description: `Mark "${g.title}" as At Risk`,
          payload: { goalId: g.id, status: 'at-risk' },
          applied: false,
        })),
      };
    }
  }

  // Block or stuck
  if (msg.includes('blocked') || msg.includes('stuck') || msg.includes('can\'t progress')) {
    const inProgressTasks = state.tasks.filter((t) => t.status === 'in-progress');
    if (inProgressTasks.length > 0) {
      return {
        message: `Let's unblock things. I see ${inProgressTasks.length} tasks in progress. Which one is stuck? I can mark it as blocked and we can figure out next steps.`,
        actions: inProgressTasks.map((t) => ({
          type: 'update-task' as const,
          description: `Mark "${t.title}" as Blocked`,
          payload: { taskId: t.id, status: 'blocked' },
          applied: false,
        })),
      };
    }
    return {
      message: `What's blocking you? Tell me more and I can help adjust the plan.`,
    };
  }

  // Add a task
  if (msg.includes('add task') || msg.includes('new task') || msg.includes('create task')) {
    const activeProjects = state.projects.filter((p) => p.status === 'active' || p.status === 'planning');
    if (activeProjects.length > 0) {
      return {
        message: `Sure, which project should this task go under? Active projects: ${activeProjects.map((p) => `"${p.title}"`).join(', ')}. And what's the task title?`,
      };
    }
    return {
      message: `You don't have any active projects yet. Create a project first, then I can help add tasks to it.`,
    };
  }

  // Complete / done
  if (msg.includes('done') || msg.includes('completed') || msg.includes('finished') || msg.includes('ship')) {
    const inProgressTasks = state.tasks.filter((t) => t.status === 'in-progress');
    if (inProgressTasks.length > 0) {
      return {
        message: `Awesome! Which task did you finish? I'll mark it as done.`,
        actions: inProgressTasks.map((t) => ({
          type: 'update-task' as const,
          description: `Complete "${t.title}"`,
          payload: { taskId: t.id, status: 'done' },
          applied: false,
        })),
      };
    }
  }

  // Project progress
  if (msg.includes('how') && (msg.includes('going') || msg.includes('progress') || msg.includes('doing'))) {
    const totalTasks = state.tasks.length;
    const doneTasks = state.tasks.filter((t) => t.status === 'done').length;
    const blockedTasks = state.tasks.filter((t) => t.status === 'blocked').length;
    const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

    let assessment = '';
    if (progress >= 75) assessment = `You're crushing it at ${progress}% overall!`;
    else if (progress >= 50) assessment = `Solid progress at ${progress}% — past the halfway mark.`;
    else if (progress >= 25) assessment = `Moving along at ${progress}% — keep pushing.`;
    else assessment = `Early days at ${progress}% — plenty of runway ahead.`;

    if (blockedTasks > 0) {
      assessment += ` Heads up: ${blockedTasks} task${blockedTasks > 1 ? 's are' : ' is'} blocked.`;
    }

    return { message: assessment };
  }

  // Pause a project
  if (msg.includes('pause') || msg.includes('hold') || msg.includes('deprioritize')) {
    const activeProjects = state.projects.filter((p) => p.status === 'active');
    if (activeProjects.length > 0) {
      return {
        message: `Which project should we pause? Here are your active ones:`,
        actions: activeProjects.map((p) => ({
          type: 'update-project' as const,
          description: `Pause "${p.title}"`,
          payload: { projectId: p.id, status: 'paused' },
          applied: false,
        })),
      };
    }
  }

  // Strategy / pivot
  if (msg.includes('strategy') || msg.includes('pivot') || msg.includes('change direction') || msg.includes('rethink')) {
    return {
      message: `Let's think strategically. What's changed? Tell me about the new information or shift, and I can suggest adjustments to your goals and projects.`,
    };
  }

  // Break down
  if (msg.includes('break down') || msg.includes('breakdown') || msg.includes('split') || msg.includes('decompose')) {
    return {
      message: `Good thinking — breaking things down makes them actionable. Which project or task do you want to decompose? Tell me the name and I'll help you think through sub-tasks.`,
    };
  }

  // Help
  if (msg.includes('help') || msg.includes('what can you do')) {
    return {
      message: `I'm your strategy copilot. Here's what I can help with:\n\n• "How are things going?" — Progress overview\n• "Mark [task] as done" — Complete tasks\n• "I'm blocked on..." — Flag blockers\n• "Reprioritize goals" — Reorder priorities\n• "Pause [project]" — Hold a project\n• "Break down [project]" — Decompose into tasks\n• "Let's rethink strategy" — Strategic pivot\n• Ask me anything about your dashboard!`,
    };
  }

  // Default contextual response
  const totalGoals = state.goals.length;
  const totalProjects = state.projects.length;
  const totalTasks = state.tasks.length;

  if (totalGoals === 0) {
    return {
      message: `Looks like you haven't set up any goals yet. Head to the Goals view and define your high-level objectives for the year. Once you have goals, I can help you build out projects and tasks.`,
    };
  }

  return {
    message: `Got it. You have ${totalGoals} goal${totalGoals !== 1 ? 's' : ''}, ${totalProjects} project${totalProjects !== 1 ? 's' : ''}, and ${totalTasks} task${totalTasks !== 1 ? 's' : ''} on the board. What would you like to work on? Try "help" to see what I can do.`,
  };
}

export function getGreeting(state: DashboardState): string {
  const hour = new Date().getHours();
  const timeGreeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  if (state.goals.length === 0) {
    return `${timeGreeting}! Ready to set up your goals for the year? I'm here to help you build out your strategy.`;
  }

  const blockedTasks = state.tasks.filter((t) => t.status === 'blocked');
  if (blockedTasks.length > 0) {
    return `${timeGreeting}! Heads up — you have ${blockedTasks.length} blocked task${blockedTasks.length > 1 ? 's' : ''}. Want to work through those?`;
  }

  const totalTasks = state.tasks.length;
  const doneTasks = state.tasks.filter((t) => t.status === 'done').length;
  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return `${timeGreeting}! You're at ${progress}% overall progress across ${state.goals.length} goal${state.goals.length > 1 ? 's' : ''}. What should we focus on today?`;
}
