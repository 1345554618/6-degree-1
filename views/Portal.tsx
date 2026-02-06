
import React from 'react';

interface PortalProps {
  onLogin: () => void;
}

const Portal: React.FC<PortalProps> = ({ onLogin }) => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-between">
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vh] h-[80vh] border border-primary/20 rounded-full animate-pulse"></div>
        <img alt="Deep space nebula" className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-screen" src="https://picsum.photos/1920/1080?random=1" />
      </div>

      <header className="w-full flex items-center justify-between px-8 py-6 max-w-7xl">
        <div className="flex items-center gap-3">
          <div className="size-8 flex items-center justify-center bg-primary rounded-lg shadow-[0_0_15px_rgba(19,91,236,0.5)]">
            <span className="material-symbols-outlined text-white text-xl">hub</span>
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold tracking-[0.1em] uppercase leading-none text-white">Social Earth</h2>
            <span className="text-[10px] text-primary font-bold tracking-[0.3em] uppercase">Lattice Portal v2.0</span>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <button className="text-xs font-semibold uppercase tracking-widest text-white/60 hover:text-white">Network Status</button>
          <button className="text-xs font-semibold uppercase tracking-widest text-white/60 hover:text-white">Documentation</button>
        </nav>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 w-full">
        <div className="glass-panel w-full max-w-[440px] p-10 rounded-xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2 text-white">Initialize Link</h1>
            <p className="text-white/50 text-sm font-light">Enter your neural credentials to synchronize.</p>
          </div>
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-2 group">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80 ml-1">Neural ID</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-white/30 group-focus-within:text-primary">fingerprint</span>
                <input className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-0 rounded-lg py-4 pl-12 pr-4 text-sm placeholder:text-white/20 text-white" placeholder="Enter unique node identifier" type="text" defaultValue="CORE-NODE-782" />
              </div>
            </div>
            <div className="space-y-2 group">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-primary/80 ml-1">Access Key</label>
              <div className="relative flex items-center">
                <span className="material-symbols-outlined absolute left-4 text-white/30 group-focus-within:text-primary">key</span>
                <input className="w-full bg-white/5 border border-white/10 focus:border-primary focus:ring-0 rounded-lg py-4 pl-12 pr-4 text-sm placeholder:text-white/20 text-white" placeholder="••••••••" type="password" defaultValue="password" />
              </div>
            </div>
            <div className="flex items-center justify-between text-[11px] font-medium tracking-wide">
              <label className="flex items-center gap-2 cursor-pointer text-white/40 hover:text-white/60">
                <input className="rounded border-white/10 bg-white/5 text-primary focus:ring-0" type="checkbox" /> Keep Connection Active
              </label>
              <button type="button" className="text-primary hover:underline">Frequency Recovery</button>
            </div>
            <button className="w-full group relative flex items-center justify-center bg-primary hover:bg-primary/90 py-4 rounded-lg font-bold uppercase tracking-[0.2em] text-sm shadow-[0_4px_20px_rgba(19,91,236,0.3)] transition-all overflow-hidden text-white">
              <span className="relative z-10">Initialize Connection</span>
              <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500"></div>
            </button>
          </form>
          <div className="mt-10 pt-8 border-t border-white/5">
            <div className="flex items-start gap-3 opacity-60">
              <span className="material-symbols-outlined text-sm mt-1">info</span>
              <p className="text-[11px] leading-relaxed italic text-white/80">
                "Everyone is connected by a chain of no more than six acquaintances. Our lattice visualizes these invisible threads of humanity."
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full px-8 py-6 text-center text-white/20 text-[10px] uppercase tracking-[0.3em]">
        © 2024 Social Earth Network • Secure Terminal 4-Beta
      </footer>
    </div>
  );
};

export default Portal;
