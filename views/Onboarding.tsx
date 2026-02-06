
import React, { useState } from 'react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);

  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 bg-background-dark">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 size-[800px] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 -right-1/4 size-[600px] bg-accent-purple/10 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#232f48 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <header>
            <div className="flex items-center gap-3 text-primary mb-6">
              <div className="size-10 flex items-center justify-center bg-primary rounded-xl text-white shadow-lg shadow-primary/20">
                <span className="material-symbols-outlined text-2xl">public</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">Social Earth</h1>
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">Initialize Your Node</h2>
            <p className="text-slate-400">Establish your presence in the global 3D social graph.</p>
          </header>

          <div className="flex items-center gap-4 py-2">
            <div className={`flex items-center gap-2 ${step === 1 ? 'opacity-100' : 'opacity-50'}`}>
              <div className="size-8 rounded-full bg-primary flex items-center justify-center text-sm font-bold text-white">1</div>
              <span className="text-sm font-medium text-white">Node Identity</span>
            </div>
            <div className="h-px w-12 bg-slate-800"></div>
            <div className={`flex items-center gap-2 ${step === 2 ? 'opacity-100' : 'opacity-50'}`}>
              <div className="size-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sm font-bold text-white">2</div>
              <span className="text-sm font-medium text-white">Core Connections</span>
            </div>
          </div>

          <div className="glass-panel rounded-2xl p-8 flex flex-col gap-8">
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">fingerprint</span>
                <h3 className="text-xl font-bold text-white">Node Identity</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Full Name</label>
                  <input className="w-full bg-slate-900/50 border-slate-700 focus:border-primary focus:ring-primary/20 rounded-xl px-4 py-3 text-white transition-all" placeholder="Enter your full name" type="text" defaultValue="Alex Rivera" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-500 ml-1">Professional Role</label>
                  <input className="w-full bg-slate-900/50 border-slate-700 focus:border-primary focus:ring-primary/20 rounded-xl px-4 py-3 text-white transition-all" placeholder="e.g. Systems Architect" type="text" defaultValue="Principal Network Architect" />
                </div>
              </div>
            </section>

            <section className="space-y-6 pt-6 border-t border-white/5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 text-white">
                  <span className="material-symbols-outlined text-primary">hub</span>
                  <h3 className="text-xl font-bold">Core Connections</h3>
                </div>
                <button className="text-xs font-bold text-primary hover:text-white flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">upload</span> IMPORT CONTACTS
                </button>
              </div>
              <p className="text-sm text-slate-400">Seed your network with 3 people you know to activate the engine.</p>
              <div className="space-y-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5 hover:border-primary/30 group">
                    <div className="size-10 rounded-full bg-slate-800 flex items-center justify-center border border-white/10 text-slate-500 group-hover:text-primary">
                      <span className="material-symbols-outlined">person_add</span>
                    </div>
                    <input className="bg-transparent border-none focus:ring-0 text-sm w-full p-0 text-white placeholder:text-slate-600" placeholder={`Connection ${i} (Email or Username)`} type="text" />
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-4 flex flex-col gap-4">
              <button onClick={onComplete} className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-xl group">
                Join the Sphere
                <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>
              <p className="text-center text-[10px] text-slate-500 uppercase tracking-widest font-bold">By joining, you consent to neural map indexing</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="glass-panel rounded-2xl p-8 h-full flex flex-col relative overflow-hidden">
            <h3 className="text-xl font-bold flex items-center gap-2 text-white">
              <span className="material-symbols-outlined text-primary">visibility</span> Neural Map Preview
            </h3>
            <div className="flex-1 flex flex-center py-12 items-center justify-center">
              <div className="relative size-64 flex items-center justify-center">
                <div className="absolute inset-0 border border-primary/20 rounded-full animate-[spin_20s_linear_infinite]"></div>
                <div className="absolute inset-4 border border-accent-purple/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                <div className="size-12 bg-primary rounded-full flex items-center justify-center shadow-[0_0_30px_#135bec] relative z-10 node-pulse border border-white/20">
                  <span className="material-symbols-outlined text-white">person</span>
                </div>
              </div>
            </div>
            <div className="bg-black/40 border border-white/5 rounded-xl p-4 font-mono text-[10px] space-y-1 overflow-hidden">
              <p className="text-primary">[08:42:01] INITIALIZING_CORE_HEURISTICS...</p>
              <p className="text-slate-300">[08:42:02] CALIBRATING_SPHERICAL_COORDINATES: <span className="text-accent-purple">40.7128° N, 74.0060° W</span></p>
              <p className="text-slate-300">[08:42:04] SCANNING_SIX_DEGREES_PROXIMITY... <span className="text-green-500">READY</span></p>
              <p className="text-primary animate-pulse">[08:42:05] AWAITING_CORE_CONNECTIONS_INPUT_</p>
            </div>
          </div>
          <div className="glass-panel rounded-2xl p-5 flex items-start gap-4">
            <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary">tips_and_updates</span>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white mb-1">Did you know?</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Most people are connected to everyone else by an average of just six steps.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
