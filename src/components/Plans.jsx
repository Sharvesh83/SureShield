import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { CheckCircle2, Loader2 } from 'lucide-react';

export default function Plans() {
  const { state, updateState, data } = useAppStore();
  const navigate = useNavigate();
  const [isActivating, setIsActivating] = useState(false);

  const selectedPlan = data.plans.find(p => p.id === state.plan) || data.plans[1];

  const handleActivate = () => {
    if (isActivating) return;
    
    setIsActivating(true);
    setTimeout(() => {
      setIsActivating(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 pb-[160px] md:pb-32 pt-6">
      <div className="pt-2 md:pt-6 mb-8 lg:text-center">
        <h1 className="text-4xl md:text-5xl font-syne font-bold mb-3 tracking-tight">Choose Your Shield</h1>
        <p className="text-brand-slate text-base">Plans renew every Monday. Cancel anytime without penalty.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-10">
        {data.plans.map(p => (
          <div 
            key={p.id}
            onClick={() => updateState({ plan: p.id })} 
            className={`relative rounded-[2rem] p-8 border cursor-pointer transition-all duration-300 overflow-hidden ${state.plan === p.id ? 'glass-indigo border-brand-indigo animate-pulse-border transform md:scale-105 shadow-[0_20px_50px_rgba(129,140,248,0.25)] z-10' : 'glass border-white/5 hover:bg-white/5 opacity-90 hover:opacity-100 z-0'}`}
          >
            {p.recommended && (
              <div className="absolute top-0 right-0 bg-brand-indigo/90 text-white text-[11px] font-bold px-4 py-2 rounded-bl-[1.5rem] z-10 tracking-widest">
                RECOMMENDED
              </div>
            )}
            {p.maxCover && (
              <div className="absolute top-0 right-0 bg-gradient-to-r from-brand-amber to-brand-red text-white text-[11px] font-bold px-4 py-2 rounded-bl-[1.5rem] z-10 tracking-widest">
                MAX COVER
              </div>
            )}
            
            <div className="mb-8 relative z-10">
              <h3 className="font-syne font-bold text-3xl text-white mb-2 tracking-tight">{p.name}</h3>
              <div className="flex gap-2 text-[10px] font-bold tracking-wider uppercase mb-6">
                <span className="bg-white/10 px-2 py-1 rounded-md text-brand-slate border border-white/5">All Shifts</span>
                {p.maxCover && <span className="bg-white/10 px-2 py-1 rounded-md text-brand-slate border border-white/5">Weekends</span>}
              </div>

              <div className="flex items-baseline">
                <span className="font-syne font-bold text-[3rem] text-white leading-none">₹{p.price}</span>
                <span className="text-lg text-brand-slate ml-1">/wk</span>
              </div>
            </div>
            
            <ul className="space-y-4 relative z-10">
              {p.coverItems.map((item, idx) => (
                <li key={idx} className="flex items-start text-base font-medium text-brand-slate">
                  <CheckCircle2 className="w-6 h-6 text-brand-emerald mr-3 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            
            {state.plan === p.id && <div className="shimmer-line"></div>}
          </div>
        ))}
      </div>

      {/* Sticky Summary / CTA Responsive adaptation */}
      <div className="fixed bottom-[90px] md:bottom-0 left-0 right-0 w-full bg-gradient-to-t from-[#0B0F1A] via-[#0B0F1A] to-transparent z-20 pb-4 md:pb-8 pt-10">
        <div className="max-w-4xl mx-auto px-4 w-full flex flex-col md:flex-row gap-4 items-center">
          <div className="glass flex flex-1 items-center justify-between p-4 px-6 rounded-2xl w-full border-brand-border shadow-2xl">
            <div className="flex flex-col">
              <span className="text-[10px] md:text-xs text-brand-slate font-bold uppercase tracking-widest mb-1">Max Payout</span>
              <span className="text-brand-emerald font-syne font-bold text-2xl md:text-3xl leading-none">₹{selectedPlan.max.toLocaleString()}/wk</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] md:text-xs text-brand-slate font-bold uppercase tracking-widest mb-1">Coverage Scope</span>
              <span className="text-white font-bold text-lg md:text-xl leading-none">{selectedPlan.triggers} Triggers</span>
            </div>
          </div>
          <button 
            onClick={handleActivate} 
            disabled={isActivating}
            className="w-full md:w-auto md:min-w-[280px] py-6 px-10 rounded-full bg-brand-indigo text-white font-bold text-xl transition-all transform active:scale-95 flex justify-center items-center shadow-[0_8px_30px_rgba(129,140,248,0.5)] md:hover:brightness-110 disabled:opacity-80 disabled:cursor-not-allowed"
          >
            <span>{isActivating ? 'Activating Shield...' : `Activate ${selectedPlan.id} \u2192`}</span>
            {isActivating && <Loader2 className="animate-spin ml-3 h-6 w-6 text-white" />}
          </button>
        </div>
      </div>
    </div>
  );
}
