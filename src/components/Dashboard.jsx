import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { AlertTriangle, Info } from 'lucide-react';

export default function Dashboard() {
  const { state, data } = useAppStore();
  const navigate = useNavigate();
  const [time, setTime] = useState('--:--:--');
  const [earnings, setEarnings] = useState(0);

  const activePlan = data.plans.find(p => p.id === state.plan) || data.plans[1];

  useEffect(() => {
    // Clock setup
    const timerId = setInterval(() => {
      const now = new Date();
      setTime(
        [now.getHours(), now.getMinutes(), now.getSeconds()]
          .map(v => v < 10 ? '0' + v : v)
          .join(':')
      );
    }, 1000);

    // Earnings counter animation
    const duration = 1500;
    const target = 2450;
    let startTimestamp = null;
    
    const animate = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setEarnings(Math.floor(easeOut * target));
      
      if (progress < 1) {
        window.requestAnimationFrame(animate);
      }
    };
    window.requestAnimationFrame(animate);

    return () => clearInterval(timerId);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-10 animate-fade-slide-up pt-6 w-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-8 md:mb-10 lg:mt-6">
        <div className="mb-4 md:mb-0">
          <h2 className="text-sm md:text-base text-brand-slate font-medium mb-1">
            Good afternoon, <span className="text-white">{state.userName || 'Ravi'}</span> 👋
          </h2>
          <div className="font-syne font-bold text-3xl md:text-4xl tracking-tight">{time}</div>
        </div>
        <div className="glass flex items-center gap-2 px-4 py-2 rounded-full border border-brand-emerald/30 bg-brand-emerald/10 shadow-[0_0_15px_rgba(34,197,94,0.15)] relative overflow-hidden self-start md:self-auto">
          <div className="w-2.5 h-2.5 rounded-full bg-brand-emerald animate-ping absolute ml-0.5"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-brand-emerald relative z-10"></div>
          <span className="text-[11px] md:text-xs font-bold text-brand-emerald tracking-wider relative z-10 uppercase">SHIELD ACTIVE</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8 flex flex-col gap-6">

          {/* Alert Banner */}
          <div 
            onClick={() => navigate('/trigger')} 
            className="glass rounded-2xl md:rounded-3xl p-5 border-brand-red/30 cursor-pointer animate-pulse-bg transition-transform hover:-translate-y-1 active:scale-[0.98] relative overflow-hidden group"
          >
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-full bg-brand-red/20 flex items-center justify-center shrink-0">
                <AlertTriangle className="text-brand-red w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base md:text-lg mb-1">Heavy Rain Warning — 6PM</h4>
                <p className="text-brand-red text-sm font-bold opacity-90 flex items-center">
                  Tap to see payout estimate <span className="group-hover:translate-x-1 transition-transform inline-block ml-1.5">&rarr;</span>
                </p>
              </div>
            </div>
          </div>

          {/* Hero Card */}
          <div className="glass-indigo rounded-[2rem] md:rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-brand-indigo blur-[80px] opacity-40"></div>
            <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-brand-emerald blur-[80px] opacity-20"></div>
            
            <div className="relative z-10">
              <p className="text-[11px] md:text-xs font-bold tracking-widest text-brand-indigo mb-3 uppercase flex items-center gap-2">
                <Info className="w-4 h-4" />
                Earnings Protected This Week
              </p>
              <div className="font-syne font-bold text-[4rem] md:text-[6rem] leading-none mb-8 text-white tracking-tighter flex items-end">
                <span className="text-4xl md:text-5xl text-white/50 mr-2 mb-2 md:mb-4 font-dmsans">₹</span>
                {earnings.toLocaleString()}
              </div>
              
              <div className="grid grid-cols-3 gap-4 md:gap-6">
                <div className="glass rounded-2xl p-4 md:p-5 border-white/5 bg-black/20 text-center flex flex-col items-center">
                  <span className="text-brand-slate text-[10px] md:text-xs font-bold uppercase tracking-wider block mb-1">Payouts</span>
                  <span className="font-syne font-bold text-2xl md:text-3xl text-white">3</span>
                </div>
                <div className="glass rounded-2xl p-4 md:p-5 border-white/5 bg-black/20 text-center flex flex-col items-center">
                  <span className="text-brand-slate text-[10px] md:text-xs font-bold uppercase tracking-wider block mb-1">Shifts</span>
                  <span className="font-syne font-bold text-2xl md:text-3xl text-white">2</span>
                </div>
                <div className="glass rounded-2xl p-4 md:p-5 border-white/5 bg-black/20 text-center flex flex-col items-center">
                  <span className="text-brand-slate text-[10px] md:text-xs font-bold uppercase tracking-wider block mb-1">Days Left</span>
                  <span className="font-syne font-bold text-2xl md:text-3xl text-white">4</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div>
            <h3 className="text-xs font-bold text-brand-slate tracking-widest mb-4 flex items-center uppercase mt-2 lg:mt-0">
              ⚡ Live Conditions <span className="mx-2 text-white/20">|</span> <span className="text-white">{state.city.toUpperCase()}</span>
            </h3>
            <div className="grid grid-cols-3 lg:grid-cols-2 lg:gap-4 xl:grid-cols-3 gap-3">
              <div className="glass rounded-2xl p-4 pb-5 flex flex-col items-center justify-center relative border-brand-amber/20 bg-brand-amber/5">
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-brand-amber shadow-[0_0_8px_#F59E0B]"></div>
                <span className="text-4xl mb-3 drop-shadow-md">🌧️</span>
                <span className="text-[10px] md:text-xs text-brand-slate font-bold uppercase mb-1">Rainfall</span>
                <span className="font-bold text-base md:text-lg text-brand-amber leading-none">8.4mm</span>
              </div>
              <div className="glass rounded-2xl p-4 pb-5 flex flex-col items-center justify-center relative border-brand-amber/20 bg-brand-amber/5">
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-brand-amber shadow-[0_0_8px_#F59E0B]"></div>
                <span className="text-4xl mb-3 drop-shadow-md">🌡️</span>
                <span className="text-[10px] md:text-xs text-brand-slate font-bold uppercase mb-1">Temp</span>
                <span className="font-bold text-base md:text-lg text-brand-amber leading-none">38&deg;C</span>
              </div>
              <div className="glass rounded-2xl p-4 pb-5 flex flex-col items-center justify-center relative border-brand-amber/20 bg-brand-amber/5">
                <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-brand-amber shadow-[0_0_8px_#F59E0B]"></div>
                <span className="text-4xl mb-3 drop-shadow-md">💨</span>
                <span className="text-[10px] md:text-xs text-brand-slate font-bold uppercase mb-1">AQI</span>
                <span className="font-bold text-base md:text-lg text-brand-amber leading-none">167</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-2">
            <div className="glass rounded-3xl p-6 flex flex-col gap-4 border-white/5 bg-white/5">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-base md:text-lg mb-1 text-white">{activePlan.name} Coverage</h4>
                  <p className="text-xs md:text-sm text-brand-slate font-medium">{activePlan.triggers} Triggers Covered &middot; Active Shifts</p>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-brand-slate uppercase font-bold mb-1">Premium Paid</div>
                  <div className="font-bold text-lg text-white">₹{activePlan.price}/wk</div>
                </div>
              </div>
            </div>
            
            <div className="glass rounded-3xl p-5 border-white/5 bg-white/5 relative overflow-hidden flex items-center shadow-lg">
              <div className="absolute left-0 top-0 bottom-0 w-2 bg-brand-amber"></div>
              <div className="ml-3 w-full py-1">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-bold text-base text-white">Next Risk Window</h4>
                  <span className="text-[10px] md:text-xs bg-brand-amber/20 text-brand-amber outline outline-1 outline-brand-amber/30 px-2 py-1 rounded font-bold uppercase tracking-wider">High Risk</span>
                </div>
                <p className="text-sm text-brand-slate font-medium">Tonight 6PM–9PM &middot; Rain probability 78%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
