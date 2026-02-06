
import React, { useState } from 'react';
import Portal from './views/Portal';
import Onboarding from './views/Onboarding';
import GlobalView from './views/GlobalView';
import ManagerView from './views/Manager';
import PathFinderView from './views/PathFinder';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('PORTAL');

  const navigateTo = (view: AppView) => {
    setCurrentView(view);
  };

  const renderView = () => {
    switch (currentView) {
      case 'PORTAL':
        return <Portal onLogin={() => navigateTo('ONBOARDING')} />;
      case 'ONBOARDING':
        return <Onboarding onComplete={() => navigateTo('GLOBAL')} />;
      case 'GLOBAL':
        return <GlobalView currentView={currentView} onNavigate={navigateTo} />;
      case 'MANAGER':
        return <ManagerView currentView={currentView} onNavigate={navigateTo} />;
      case 'PATHFINDER':
        return <PathFinderView currentView={currentView} onNavigate={navigateTo} />;
      default:
        return <Portal onLogin={() => navigateTo('ONBOARDING')} />;
    }
  };

  return (
    <div className="h-screen w-full flex flex-col overflow-hidden bg-background-dark">
      {renderView()}
    </div>
  );
};

export default App;
