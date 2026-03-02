import { useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { GoalList } from './components/goals/GoalList';
import { ProjectList } from './components/projects/ProjectList';
import { TaskList } from './components/tasks/TaskList';
import { StrategyView } from './components/strategy/StrategyView';
import { BotButton } from './components/bot/BotButton';
import { useViewStore } from './store/useViewStore';
import { loadSampleData } from './data/sampleData';

function App() {
  const { activeView } = useViewStore();

  useEffect(() => {
    loadSampleData();
  }, []);

  const renderView = () => {
    switch (activeView) {
      case 'goals':
        return <GoalList />;
      case 'projects':
        return <ProjectList />;
      case 'tasks':
        return <TaskList />;
      case 'strategy':
        return <StrategyView />;
      default:
        return <GoalList />;
    }
  };

  return (
    <Layout>
      {renderView()}
      <BotButton />
    </Layout>
  );
}

export default App;
