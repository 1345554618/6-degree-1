
import React from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-6 py-3 glass-panel z-50">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3 text-primary">
          <div className="size-8 flex items-center justify-center bg-primary rounded-lg text-white">
            <span className="material-symbols-outlined">public</span>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-tight text-white">Social Earth</h2>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => onNavigate('GLOBAL')}
            className={`text-sm transition-colors ${currentView === 'GLOBAL' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-slate-400 font-medium hover:text-white'}`}
          >
            Global View
          </button>
          <button 
            onClick={() => onNavigate('MANAGER')}
            className={`text-sm transition-colors ${currentView === 'MANAGER' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-slate-400 font-medium hover:text-white'}`}
          >
            Relationship Manager
          </button>
          <button 
            onClick={() => onNavigate('PATHFINDER')}
            className={`text-sm transition-colors ${currentView === 'PATHFINDER' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-slate-400 font-medium hover:text-white'}`}
          >
            Path Finder
          </button>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2 bg-slate-900/50 p-1 rounded-xl border border-white/5">
          <button className="px-4 py-1.5 rounded-lg text-xs font-bold text-slate-400 hover:text-white transition-all">Manual Exploration</button>
          <button className="px-4 py-1.5 rounded-lg text-xs font-bold bg-primary text-white shadow-lg shadow-primary/20">Optimized Routing</button>
        </div>
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border-2 border-primary/50 cursor-pointer" style={{ backgroundImage: 'url("https://picsum.photos/100")' }}></div>
      </div>
    </header>
  );
};

export default Header;
