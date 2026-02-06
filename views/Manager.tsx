
import React from 'react';
import Header from '../components/Header';
import { AppView } from '../types';

interface ManagerViewProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const ManagerView: React.FC<ManagerViewProps> = ({ currentView, onNavigate }) => {
  return (
    <div className="h-screen w-full flex flex-col bg-background-dark">
      <Header currentView={currentView} onNavigate={onNavigate} />
      <main className="flex-1 px-6 py-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 overflow-y-auto custom-scrollbar">
        {/* Left Side: Profile & Relationship Manager */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          <section className="glass-panel rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex gap-6 items-center">
              <div className="relative">
                <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-24 border-2 border-primary p-1" style={{ backgroundImage: 'url("https://picsum.photos/150?random=10")' }}></div>
                <div className="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full border-2 border-background-dark">RANK #1,240</div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Alex Rivera</h1>
                <p className="text-slate-500 text-sm">Principal Network Architect</p>
                <div className="flex gap-4 mt-2">
                  <span className="text-xs flex items-center gap-1 text-slate-400"><span className="material-symbols-outlined text-sm">group</span> 14.2k Reach</span>
                  <span className="text-xs flex items-center gap-1 text-slate-400"><span className="material-symbols-outlined text-sm">account_tree</span> 0.42 Cluster</span>
                </div>
              </div>
            </div>
            <button className="px-4 py-2 border border-slate-700 rounded-lg text-sm font-semibold text-white hover:bg-slate-800">Edit Profile</button>
          </section>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Total Reach', value: '14,204', trend: '+12%', color: 'text-emerald-500' },
              { label: 'Avg. Degrees', value: '3.41', trend: '-0.1%', color: 'text-orange-500' },
              { label: 'Density', value: '0.12%', trend: '+2%', color: 'text-emerald-500' }
            ].map(stat => (
              <div key={stat.label} className="glass-panel p-4 rounded-lg">
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">{stat.label}</p>
                <div className="flex items-end gap-2 mt-1">
                  <span className="text-2xl font-bold text-white">{stat.value}</span>
                  <span className={`${stat.color} text-xs font-bold mb-1`}>{stat.trend}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-lg font-bold text-white">Relationship Manager</h3>
              <button className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                <span className="material-symbols-outlined text-lg">person_add</span> Add New Relation
              </button>
            </div>
            <div className="glass-panel flex items-center gap-3 px-4 py-2 rounded-lg">
              <span className="material-symbols-outlined text-slate-400">search</span>
              <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-500 text-white" placeholder="Filter by name, degree, or proximity..." type="text" />
              <button className="material-symbols-outlined text-slate-400 hover:text-primary transition-colors">tune</button>
            </div>
            <div className="space-y-3 overflow-y-auto max-h-[400px] pr-2 custom-scrollbar">
              {[
                { name: 'Sarah Jenkins', role: 'CTO, NeuralLink Systems', strength: 85 },
                { name: 'Marcus Thorne', role: 'Investment Partner', strength: 62 },
                { name: 'Elena Rodriguez', role: 'Data Ethicist', strength: 41 }
              ].map(person => (
                <div key={person.name} className="glass-panel p-4 rounded-lg flex items-center justify-between hover:bg-white/5 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-full border border-primary/20 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/100?random=${person.name})` }}></div>
                    <div>
                      <h4 className="font-bold text-sm text-white">{person.name}</h4>
                      <p className="text-xs text-slate-500">{person.role}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="h-1 w-24 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${person.strength}%` }}></div>
                        </div>
                        <span className="text-[10px] font-bold text-primary">{person.strength}% STRENGTH</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-primary/10 text-primary uppercase">1st Degree</span>
                    <button className="size-8 rounded-full flex items-center justify-center hover:bg-primary/20 text-slate-400"><span className="material-symbols-outlined text-sm">more_vert</span></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: 3D Visualization Preview */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel rounded-xl overflow-hidden flex flex-col h-full min-h-[500px]">
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <h3 className="font-bold text-sm text-white">Global Perspective</h3>
              <div className="flex gap-2 text-slate-400">
                <button className="size-8 glass-panel flex items-center justify-center rounded hover:text-primary"><span className="material-symbols-outlined text-sm">fullscreen</span></button>
                <button className="size-8 glass-panel flex items-center justify-center rounded hover:text-primary"><span className="material-symbols-outlined text-sm">refresh</span></button>
              </div>
            </div>
            <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-slate-900/40">
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #135bec 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
              <div className="size-4 bg-primary rounded-full node-pulse"></div>
              {/* Connections mock */}
              {[12, 160, -45, -110].map(rot => (
                <div key={rot} className="absolute top-1/2 left-1/2 w-40 h-px bg-gradient-to-r from-primary to-transparent origin-left" style={{ transform: `rotate(${rot}deg)` }}></div>
              ))}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-48 border border-white/5 rounded-full"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-80 border border-white/5 rounded-full"></div>
            </div>
            <div className="p-4 bg-background-dark/80 backdrop-blur border-t border-white/10">
              <p className="text-xs font-bold mb-3 uppercase text-slate-400">Quick Inject Node</p>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <input className="bg-white/5 border-slate-700 rounded text-xs text-white" placeholder="Identity Label" type="text" />
                <select className="bg-white/5 border-slate-700 rounded text-xs text-slate-400"><option>Professional</option><option>Mentor</option></select>
              </div>
              <button className="w-full py-2 bg-primary/20 text-primary border border-primary/30 rounded text-xs font-bold hover:bg-primary/30 uppercase tracking-widest">Initialize Connection</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ManagerView;
