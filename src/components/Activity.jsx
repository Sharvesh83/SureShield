import { useAppStore } from '../store';

export default function Activity() {
  const { data } = useAppStore();

  return (
    <div className="max-w-6xl mx-auto px-6 md:px-10 pt-8 animate-fade-slide-up w-full">
      <h1 className="text-4xl md:text-5xl font-syne font-bold mb-8 md:mb-12 tracking-tight lg:text-center mt-2">
        Your Activity
      </h1>
      
      {/* Summary Box */}
      <div className="glass flex flex-col md:flex-row md:justify-between items-start md:items-center rounded-[2.5rem] p-8 md:p-10 mb-10 md:mb-14 border-brand-emerald/30 bg-gradient-to-br from-brand-emerald/20 to-transparent overflow-hidden relative shadow-[0_15px_40px_rgba(34,197,94,0.15)]">
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-brand-emerald/30 rounded-full blur-[60px]"></div>
        
        <div className="relative z-10 mb-6 md:mb-0">
          <span className="text-xs md:text-sm font-bold text-brand-emerald uppercase tracking-widest block mb-2">
            Total protected returns this week
          </span>
          <div className="font-syne font-bold text-5xl md:text-6xl text-white">₹1,240</div>
        </div>
        
        <div className="w-16 h-16 md:w-20 md:h-20 bg-brand-emerald/20 rounded-full flex items-center justify-center text-3xl md:text-4xl relative z-10 border border-brand-emerald/30 shadow-2xl skew-x-[10deg]">
          🛡️
        </div>
      </div>

      <h3 className="text-sm md:text-base font-bold text-brand-slate tracking-widest mb-6 uppercase border-b border-brand-border pb-4">
        Recent Events Ledger
      </h3>
      
      <div className="flex flex-col gap-4 md:gap-5">
        {data.activities.map((act, i) => (
          <div key={i} className="glass flex justify-between items-center p-5 md:p-6 rounded-3xl border-white/5 hover:bg-white/5 transition-colors">
            <div className="flex items-center gap-4 md:gap-5">
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center text-xl md:text-2xl bg-black/30 border border-white/10 shadow-inner shrink-0">
                {act.amount > 0 ? '💸' : '🛡️'}
              </div>
              <div>
                <h4 className="font-bold text-base md:text-lg text-white mb-1">{act.desc}</h4>
                <p className="text-xs md:text-sm font-medium text-brand-slate opacity-80">{act.date}</p>
              </div>
            </div>
            <div className="flex flex-col items-end shrink-0">
              <span className={`font-bold font-syne ${act.amount > 0 ? 'text-brand-emerald' : 'text-white'} text-xl md:text-2xl leading-none mb-2`}>
                {act.amount > 0 ? '+' : ''}₹{Math.abs(act.amount)}
              </span>
              <span className={`text-[10px] md:text-xs font-bold px-3 py-1 rounded-md uppercase tracking-widest ${act.status === 'PAID' ? 'bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 shadow-[0_0_10px_rgba(34,197,94,0.1)]' : 'bg-brand-slate/10 text-brand-slate border border-brand-slate/20'}`}>
                {act.status}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* End marker */}
      <div className="text-center text-brand-slate text-xs mt-12 mb-6 font-medium tracking-wide">
        Showing all activity for current billing cycle
      </div>
    </div>
  );
}
