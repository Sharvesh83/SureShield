import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Shield, Activity as ActivityIcon } from 'lucide-react';

export default function Navigation({ position }) {
  const location = useLocation();
  const navigate = useNavigate();
  const activePath = location.pathname;

  if (position === 'top') {
    return (
      <header className="hidden md:flex fixed top-0 w-full bg-brand-bg/90 backdrop-blur-[24px] border-b border-brand-border z-40 px-10 py-5 justify-between items-center shadow-[0_10px_30px_rgba(0,0,0,0.3)]">
        <div className="text-2xl font-syne font-bold tracking-tight">
          SureShield<span className="text-brand-indigo">AI</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => navigate('/dashboard')} 
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activePath === '/dashboard' ? 'bg-brand-indigo/20 text-brand-indigo border border-brand-indigo/30' : 'text-brand-slate hover:bg-white/5'}`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => navigate('/plans')} 
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activePath === '/plans' ? 'bg-brand-indigo/20 text-brand-indigo border border-brand-indigo/30' : 'text-brand-slate hover:bg-white/5'}`}
          >
            Shield Plans
          </button>
          <button 
            onClick={() => navigate('/activity')} 
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${activePath === '/activity' ? 'bg-brand-indigo/20 text-brand-indigo border border-brand-indigo/30' : 'text-brand-slate hover:bg-white/5'}`}
          >
            Activity
          </button>
        </div>
        <div className="w-10 h-10 rounded-full bg-brand-surface border border-brand-border flex items-center justify-center text-sm font-bold shadow-inner transition-transform hover:scale-105 cursor-pointer">
          RK
        </div>
      </header>
    );
  }

  // Bottom Navigation for mobile
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 max-w-[100vw] w-full mx-auto h-[90px] bg-[#0B0F1A]/80 backdrop-blur-[24px] border-t border-white/5 flex justify-evenly items-center px-4 z-40 pb-safe shadow-[0_-20px_40px_rgba(0,0,0,0.6)]">
      <button 
        onClick={() => navigate('/dashboard')} 
        className={`w-20 flex flex-col items-center justify-center py-2 relative transition-all ${activePath === '/dashboard' ? 'text-brand-indigo' : 'text-brand-slate'}`}
      >
        <div className={`w-12 h-8 rounded-full flex items-center justify-center transition-all duration-300 mb-1 pointer-events-none ${activePath === '/dashboard' ? 'bg-brand-indigo/20' : ''} ${activePath !== '/dashboard' ? '!-translate-y-2' : ''}`}>
          <Home className="w-5 h-5 pointer-events-none" strokeWidth={2.5} />
        </div>
        <span className={`text-[10px] font-bold tracking-wider transition-all duration-300 absolute bottom-1.5 pointer-events-none ${activePath === '/dashboard' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>HOME</span>
      </button>

      <button 
        onClick={() => navigate('/plans')} 
        className={`w-20 flex flex-col items-center justify-center py-2 relative transition-all ${activePath === '/plans' ? 'text-brand-indigo' : 'text-brand-slate'}`}
      >
        <div className={`w-12 h-8 rounded-full flex items-center justify-center transition-all duration-300 mb-1 pointer-events-none ${activePath === '/plans' ? 'bg-brand-indigo/20' : ''} ${activePath !== '/plans' ? '!-translate-y-2' : ''}`}>
          <Shield className="w-5 h-5 pointer-events-none" strokeWidth={2.5} />
        </div>
        <span className={`text-[10px] font-bold tracking-wider transition-all duration-300 absolute bottom-1.5 pointer-events-none ${activePath === '/plans' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>SHIELD</span>
      </button>

      <button 
        onClick={() => navigate('/activity')} 
        className={`w-20 flex flex-col items-center justify-center py-2 relative transition-all ${activePath === '/activity' ? 'text-brand-indigo' : 'text-brand-slate'}`}
      >
        <div className={`w-12 h-8 rounded-full flex items-center justify-center transition-all duration-300 mb-1 pointer-events-none ${activePath === '/activity' ? 'bg-brand-indigo/20' : ''} ${activePath !== '/activity' ? '!-translate-y-2' : ''}`}>
          <ActivityIcon className="w-5 h-5 pointer-events-none" strokeWidth={2.5} />
        </div>
        <span className={`text-[10px] font-bold tracking-wider transition-all duration-300 absolute bottom-1.5 pointer-events-none ${activePath === '/activity' ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>ACTIVITY</span>
      </button>
    </div>
  );
}
