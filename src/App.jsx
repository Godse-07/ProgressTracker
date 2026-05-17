import { useState } from 'react';
import { AppProvider } from './store/AppContext';
import Sidebar   from './components/layout/Sidebar';
import TopBar    from './components/layout/TopBar';
import Dashboard    from './pages/Dashboard';
import DailyTasks   from './pages/DailyTasks';
import JobPipeline  from './pages/JobPipeline';
import Skills       from './pages/Skills';
import Questor      from './pages/Questor';
import Analytics    from './pages/Analytics';
import WeeklyReview from './pages/WeeklyReview';

function AppInner() {
  const [page, setPage] = useState('dashboard');

  const pages = {
    dashboard: (p) => <Dashboard onNav={p} />,
    daily:     ()  => <DailyTasks />,
    pipeline:  ()  => <JobPipeline />,
    skills:    ()  => <Skills />,
    questor:   ()  => <Questor />,
    analytics: ()  => <Analytics />,
    weekly:    ()  => <WeeklyReview />,
  };

  const PageComponent = pages[page];

  return (
    <div className="app-layout">
      <Sidebar activePage={page} onNav={setPage} />
      <div className="main-content">
        <TopBar activePage={page} />
        {PageComponent ? PageComponent(setPage) : null}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
