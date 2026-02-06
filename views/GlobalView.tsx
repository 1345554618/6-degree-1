
import React from 'react';
import Header from '../components/Header';
import { AppView } from '../types';

interface GlobalViewProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const GlobalView: React.FC<GlobalViewProps> = ({ currentView, onNavigate }) => {
  return (
    <div className="h-screen w-full flex flex-col bg-background-dark">
      <Header currentView={currentView} onNavigate={onNavigate} />
      <main className="relative flex-1 flex overflow-hidden">
        {/* Background Sphere Animation */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <div className="relative size-[600px] rounded-full border border-primary/10 flex items-center justify-center sphere-glow">
            <div className="absolute inset-[-50px] border border-primary/5 rounded-full animate-pulse"></div>
            <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 500 500">
              <line x1="100" y1="100" x2="400" y2="400" stroke="#135bec" strokeDasharray="4" strokeWidth="1" />
              <line x1="400" y1="100" x2="100" y2="400" stroke="#8b5cf6" strokeDasharray="4" strokeWidth="1" />
            </svg>
            <div className="absolute top-1/4 left-1/3 size-3 bg-primary rounded-full shadow-[0_0_15px_#135bec] node-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 size-4 bg-accent-purple rounded-full shadow-[0_0_15px_#8b5cf6]"></div>
            <div className="absolute top-1/2 right-1/2 size-2 bg-white rounded-full shadow-[0_0_10px_#fff]"></div>
          </div>
        </div>

        {/* Left Control Panel */}
        <aside className="z-10 w-80 m-6 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
          <div className="glass-panel rounded-xl p-5 flex flex-col gap-6">
            <div>
              <h3 className="text-white text-lg font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">tune</span> Control Panel
              </h3>
              <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest font-semibold">Discovery Settings</p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-300">Relationship Depth</span>
                <span className="px-2 py-0.5 bg-primary/20 text-primary rounded text-xs font-bold uppercase tracking-wider">3 Degrees</span>
              </div>
              <input className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary" max="6" min="1" type="range" defaultValue="3" />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold px-1 uppercase">
                <span>1st</span><span>2nd</span><span>3rd</span><span>4th</span><span>5th</span><span>6th</span>
              </div>
            </div>
            <div className="border-t border-white/5 pt-4 flex flex-col gap-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Visualization Filters</span>
              <div className="space-y-3">
                {['Show Node Labels', 'Highlight Hubs', 'Active Connections'].map((label, idx) => (
                  <label key={label} className="flex items-center justify-between cursor-pointer">
                    <span className="text-sm text-slate-300">{label}</span>
                    <input type="checkbox" className="sr-only peer" defaultChecked={idx !== 1} />
                    <div className="w-9 h-5 bg-slate-700 rounded-full peer-checked:bg-primary relative after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full"></div>
                  </label>
                ))}
              </div>
            </div>
            <button className="w-full bg-primary hover:bg-primary/90 text-white py-3 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-base">refresh</span> Re-calculate Graph
            </button>
          </div>
          <div className="glass-panel rounded-xl p-4 flex flex-col gap-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Network Health</span>
            <div className="flex items-center gap-3">
              <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-xs text-slate-300 font-medium">Real-time sync active</span>
            </div>
          </div>
        </aside>

        {/* Right Stats Panel */}
        <aside className="z-10 w-80 m-6 flex flex-col gap-4 ml-auto overflow-y-auto custom-scrollbar">
          <div className="glass-panel rounded-xl p-5 flex flex-col gap-5">
            <h3 className="text-white text-lg font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">analytics</span> Connection Stats
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <p className="text-slate-500 text-[10px] uppercase font-bold mb-1">Total Nodes</p>
                <p className="text-xl font-bold text-primary">12,402</p>
              </div>
              <div className="bg-white/5 p-3 rounded-lg border border-white/5">
                <p className="text-slate-500 text-[10px] uppercase font-bold mb-1">Avg. Path</p>
                <p className="text-xl font-bold text-accent-purple">3.4</p>
              </div>
            </div>
            <div className="bg-primary/10 border border-primary/20 p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-300">Cluster density</span>
                <span className="text-xs font-bold text-primary">78%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[78%]"></div>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Recent Discoveries</span>
              {[
                { name: 'Alex Rivera', meta: '2nd degree • Seattle, WA' },
                { name: 'Sarah Chen', meta: '3rd degree • London, UK' },
                { name: 'Marcus Thorne', meta: '1st degree • Berlin, DE' }
              ].map(person => (
                <div key={person.name} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-lg cursor-pointer group">
                  <div className="size-8 rounded-full bg-slate-800 flex items-center justify-center border border-white/10 group-hover:border-primary/50 text-slate-400">
                    <span className="material-symbols-outlined text-sm">person</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-200">{person.name}</span>
                    <span className="text-[10px] text-slate-500">{person.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="w-full bg-white/5 border border-white/10 hover:bg-white/10 text-white py-3 rounded-lg font-bold text-xs flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">download</span> Export Network Map
          </button>
        </aside>

        {/* HUD Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-1 glass-panel p-1 rounded-xl z-20">
          {['add', 'remove', 'center_focus_strong', 'sync', 'layers'].map((icon, idx) => (
            <React.Fragment key={icon}>
              <button className={`flex size-12 items-center justify-center rounded-lg transition-all text-white ${idx === 2 ? 'bg-primary shadow-lg' : 'hover:bg-primary/20'}`}>
                <span className="material-symbols-outlined">{icon}</span>
              </button>
              {idx < 4 && <div className="h-6 w-px bg-white/10 mx-1"></div>}
            </React.Fragment>
          ))}
        </div>
      </main>
    </div>
  );
};

export default GlobalView;
