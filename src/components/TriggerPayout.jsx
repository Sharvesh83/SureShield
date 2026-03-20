import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { X, CheckCircle } from 'lucide-react';

export default function TriggerPayout() {
  const { state } = useAppStore();
  const navigate = useNavigate();
  const [payout, setPayout] = useState(0);

  useEffect(() => {
    // Delayed Counter Animation hook
    const timer = setTimeout(() => {
      const duration = 2000;
      const target = 480;
      let startTimestamp = null;
      
      const animate = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setPayout(Math.floor(easeOut * target));
        
        if (progress < 1) {
          window.requestAnimationFrame(animate);
        }
      };
      window.requestAnimationFrame(animate);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-brand-bg z-50 flex flex-col pt-10 md:pt-0 overflow-hidden w-full h-full">
      {/* Red Overlay & Glows */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-red/10 to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] bg-brand-red/30 rounded-full blur-[120px] pointer-events-none"></div>
      
      {/* Close Button for Desktop */}
      <button 
        onClick={() => navigate('/dashboard')} 
        className="hidden md:flex absolute top-10 right-10 w-12 h-12 glass rounded-full items-center justify-center text-white/50 hover:text-white transition-colors z-50 cursor-pointer"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="max-w-4xl mx-auto px-6 w-full flex flex-col h-full relative z-10 pt-10 md:pt-20 pb-8">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="w-28 h-28 md:w-36 md:h-36 bg-brand-surface rounded-full flex items-center justify-center text-6xl md:text-7xl mb-6 border border-brand-red/30 shadow-[0_0_50px_rgba(239,68,68,0.3)] drop-shadow-2xl animate-[fadeSlideUp_0.5s_ease-out_forwards]">
            🌧️
          </div>
          <h1 className="font-syne font-bold text-4xl md:text-5xl text-white mb-3 tracking-tight animate-[fadeSlideUp_0.6s_ease-out_forwards]">
            Heavy Rain Detected
          </h1>
          <p className="text-brand-slate text-base md:text-lg animate-[fadeSlideUp_0.7s_ease-out_forwards]">
            Conditions have exceeded safe working thresholds mapping to active triggers.
          </p>
        </div>

        {/* Expanded Detail Box */}
        <div className="glass-heavy rounded-[2.5rem] p-6 md:p-8 mb-6 border-white/10 shadow-2xl animate-[fadeSlideUp_0.8s_ease-out_forwards]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
            <div className="md:col-span-2">
              <span className="text-[11px] uppercase font-bold text-brand-slate tracking-widest block mb-1">Condition</span>
              <span className="font-bold text-base text-brand-red">Rainfall &gt; 10mm</span>
            </div>
            <div>
              <span className="text-[11px] uppercase font-bold text-brand-slate tracking-widest block mb-1">Detected At</span>
              <span className="font-bold text-base text-white">18:14 PM</span>
            </div>
            <div>
              <span className="text-[11px] uppercase font-bold text-brand-slate tracking-widest block mb-1">Location Zone</span>
              <span className="font-bold text-base text-white truncate max-w-full block" title={`${state.city} Area`}>
                Central {state.city}
              </span>
            </div>
          </div>
          
          <div className="h-px bg-brand-border w-full my-6"></div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center text-base">
              <span className="text-brand-slate">Affected shift timeline</span>
              <span className="font-bold">Dinner (6PM–10PM)</span>
            </div>
            <div className="flex justify-between items-center text-base">
              <span className="text-brand-slate">Est. deliveries lost</span>
              <span className="font-bold text-white text-lg">8</span>
            </div>
            <div className="flex justify-between items-center text-base">
              <span className="text-brand-slate">Avg earning/delivery</span>
              <span className="font-bold text-white text-lg">₹65</span>
            </div>
            <div className="flex justify-between items-center text-lg mt-2 pt-4 border-t border-dashed border-white/10">
              <span className="text-brand-slate font-bold uppercase text-xs tracking-widest">Estimated Loss Baseline</span>
              <span className="font-bold text-white line-through opacity-70">₹520</span>
            </div>
          </div>
        </div>

        {/* Fraud Check Bar */}
        <div className="glass rounded-2xl p-4 md:p-5 flex items-center justify-center gap-3 mb-10 border-brand-emerald/30 bg-brand-emerald/10 animate-[fadeSlideUp_0.9s_ease-out_forwards]">
          <span className="text-2xl">🤖</span>
          <span className="text-sm md:text-base font-bold text-brand-emerald tracking-wide">
            AI Verified · No anomalies detected using multi-sensor inputs
          </span>
          <CheckCircle className="w-6 h-6 text-brand-emerald ml-1" />
        </div>

        {/* Big Payout UI */}
        <div className="flex flex-col items-center mb-10 animate-[fadeSlideUp_1s_ease-out_forwards]">
          <span className="text-sm border border-brand-slate/20 rounded-full px-4 py-1.5 font-bold uppercase tracking-widest text-brand-slate mb-4">
            Claim Automatically Calculated
          </span>
          <div className="font-syne font-bold text-[6rem] md:text-[8rem] leading-none text-brand-emerald tracking-tight drop-shadow-[0_0_35px_rgba(34,197,94,0.5)] flex items-start">
            <span className="text-4xl md:text-6xl mt-3 md:mt-4 mr-2">₹</span>
            <span>{payout}</span>
          </div>
        </div>

        <div className="flex-1 min-h-[40px]"></div>

        {/* Success Actions */}
        <div className="mt-auto animate-[fadeSlideUp_1.1s_ease-out_forwards]">
          <div className="glass flex flex-col items-center justify-center rounded-[2rem] p-6 md:p-8 border-brand-emerald/50 bg-brand-emerald/10 relative overflow-hidden mb-6">
            <div className="absolute inset-0 bg-brand-emerald/10 animate-pulse-bg"></div>
            <div className="w-full flex items-center justify-center gap-4 mb-2 relative z-10">
              <div className="w-3 h-3 bg-brand-emerald rounded-full relative">
                <div className="absolute inset-0 bg-brand-emerald rounded-full animate-ping"></div>
              </div>
              <span className="font-bold text-brand-emerald tracking-[0.2em] text-base md:text-lg uppercase">
                Payout Initiated via UPI
              </span>
            </div>
            <p className="text-sm md:text-base text-white/90 font-bold relative z-10 text-center tracking-wide mt-1">
              Direct transfer arriving in ~4 mins
            </p>
          </div>
          
          <button 
            onClick={() => navigate('/dashboard')} 
            className="md:hidden w-full py-5 rounded-full bg-transparent border border-white/20 text-brand-slate font-bold text-lg transition-all hover:bg-white/5 active:scale-95"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
