
import React from 'react';
import Header from '../components/Header';
import { AppView } from '../types';

interface PathFinderViewProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const PathFinderView: React.FC<PathFinderViewProps> = ({ currentView, onNavigate }) => {
  return (
    <div className="h-screen w-full flex flex-col bg-background-dark">
      <Header currentView={currentView} onNavigate={onNavigate} />
      <main className="relative flex-1 flex overflow-hidden">
        {/* Background Visual */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
          <div className="relative size-[550px] rounded-full border border-white/5 flex items-center justify-center sphere-glow">
            <div className="absolute inset-0 rounded-full border border-white/5 rotate-12"></div>
            <div className="absolute inset-0 rounded-full border border-white/5 -rotate-45"></div>
            <svg className="absolute inset-0 w-full h-full z-10" viewBox="0 0 550 550">
              <path d="M 150 200 L 250 250 L 350 220 L 420 350" fill="none" stroke="#135bec" strokeWidth="3" strokeLinecap="round" className="opacity-80 shadow-[0_0_15px_#135bec]" />
            </svg>
            {/* Visual Markers */}
            <div className="absolute top-[200px] left-[150px] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="size-10 rounded-full border-2 border-primary bg-slate-800 overflow-hidden"><img className="w-full h-full object-cover" src="https://picsum.photos/100" /></div>
            </div>
            <div className="absolute top-[350px] left-[420px] -translate-x-1/2 -translate-y-1/2 z-20">
              <div className="size-12 rounded-full border-2 border-white bg-primary flex items-center justify-center text-white"><span className="material-symbols-outlined">person</span></div>
            </div>
          </div>
        </div>

        {/* Left Search Sidebar */}
        <aside className="z-10 w-96 m-6 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
          <div className="glass-panel rounded-2xl p-6 flex flex-col gap-6">
            <h3 className="text-white text-xl font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">route</span> Six Degrees Finder
            </h3>
            <div className="flex flex-col gap-3">
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 size-2 rounded-full bg-primary"></div>
                <input className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-sm text-white" defaultValue="You" readOnly />
              </div>
              <div className="flex justify-center -my-2 relative z-10"><button className="bg-slate-800 border border-white/10 size-8 rounded-full flex items-center justify-center text-slate-400"><span className="material-symbols-outlined text-sm">swap_vert</span></button></div>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 size-2 rounded-full bg-white"></div>
                <input className="w-full bg-slate-900 border border-white/10 rounded-xl py-3 pl-8 pr-4 text-sm text-white" defaultValue="Marcus Thorne" />
              </div>
              <button className="w-full bg-primary text-white py-3 rounded-xl font-bold text-sm mt-2">Find Optimal Path</button>
            </div>
            <div className="border-t border-white/5 pt-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Connection Path</span>
                <span className="text-xs font-bold text-primary px-2 py-0.5 bg-primary/10 rounded-full">3 Degrees</span>
              </div>
              <div className="space-y-6">
                {[
                  { name: 'You', meta: 'Origin Point', icon: 'person', color: 'bg-primary' },
                  { name: 'Alex Rivera', meta: '1st Degree • Mutual Friend', short: 'AR', color: 'border-accent-purple' },
                  { name: 'Sarah Chen', meta: '2nd Degree • Connection', short: 'SC', color: 'border-accent-purple' },
                  { name: 'Marcus Thorne', meta: 'Target User', icon: 'stars', color: 'bg-white text-black' }
                ].map((p, i, arr) => (
                  <div key={p.name} className="flex items-center gap-4 relative">
                    {i < arr.length - 1 && <div className="absolute left-5 top-10 bottom-[-24px] w-0.5 bg-slate-800"></div>}
                    <div className={`size-10 rounded-full flex items-center justify-center z-10 ${p.color} ${p.short ? 'border bg-slate-800' : ''}`}>
                      {p.icon ? <span className="material-symbols-outlined text-lg">{p.icon}</span> : <span className="text-xs font-bold">{p.short}</span>}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{p.name}</span>
                      <span className="text-[10px] text-slate-500">{p.meta}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Info Panel */}
        <aside className="z-10 w-80 m-6 flex flex-col gap-4 ml-auto overflow-y-auto custom-scrollbar">
          <div className="glass-panel rounded-xl p-5 flex flex-col gap-5">
            <h3 className="text-white text-lg font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">insights</span> Path Intelligence
            </h3>
            <div className="space-y-3">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <p className="text-slate-500 text-[10px] uppercase font-bold mb-2">Distance Score</p>
                <div className="flex items-end justify-between">
                  <p className="text-3xl font-bold text-white">3.02</p>
                  <span className="text-green-400 text-[10px] font-bold pb-1 flex items-center gap-1">
                    <span className="material-symbols-outlined text-[10px]">trending_down</span> -0.4 avg
                  </span>
                </div>
              </div>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <p className="text-slate-500 text-[10px] uppercase font-bold mb-2">Path Reliability</p>
                <span className="text-xl font-bold text-primary">94%</span>
                <div className="w-full h-1 bg-slate-800 rounded-full mt-2 overflow-hidden"><div className="h-full bg-primary w-[94%]"></div></div>
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Alternate Routes</span>
              <div className="flex items-center justify-between p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all cursor-pointer border border-transparent hover:border-white/10">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-slate-200">Via David Miller</span>
                  <span className="text-[10px] text-slate-500">4 Degrees • Low Activity</span>
                </div>
                <span className="material-symbols-outlined text-slate-600">chevron_right</span>
              </div>
            </div>
          </div>
          <button className="w-full bg-white/5 border border-white/10 text-white py-2.5 rounded-lg font-bold text-xs flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">ios_share</span> Share Connection Path
          </button>
        </aside>

        {/* Visual Legend */}
        <div className="absolute bottom-6 left-6 flex items-center gap-6 glass-panel px-4 py-3 rounded-xl z-20">
          <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-primary shadow-[0_0_8px_#135bec]"></div><span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Active Path</span></div>
          <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-accent-purple shadow-[0_0_8px_#8b5cf6]"></div><span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Intermediary</span></div>
          <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-white shadow-[0_0_8px_#fff]"></div><span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Target</span></div>
        </div>
      </main>
    </div>
  );
};

export default PathFinderView;
