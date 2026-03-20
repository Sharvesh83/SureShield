import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';

export default function Onboarding() {
  const { state, updateState, data } = useAppStore();
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const progressMap = { 1: '33.33%', 2: '66.66%', 3: '100%' };

  const handleNext = () => {
    if (step === 1 && !state.userName) return;
    
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      navigate('/plans');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-brand-bg">
      {/* Left Column: Widescreen Hero Graphics/Branding */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#0A0D15] via-brand-bg to-brand-indigo/10 p-16 flex-col justify-center relative overflow-hidden border-r border-white/5">
        <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-indigo blur-[120px] opacity-20"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-brand-emerald blur-[120px] opacity-10"></div>
        
        <div className="relative z-10 max-w-lg">
          <div className="text-3xl font-syne font-bold mb-6 tracking-tight flex items-center gap-2">
            🛡️ SureShield<span className="text-brand-indigo">AI</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-syne font-weight-800 font-bold mb-6 leading-tight tracking-tight">
            The Smart Way to <br/>
            <span className="text-brand-indigo bg-gradient-to-r from-brand-indigo to-brand-emerald bg-clip-text text-transparent">Protect Your Income</span>
          </h1>
          <p className="text-brand-slate text-lg mb-8 leading-relaxed">
            Directly connected to weather sensors and platform logs. Automating claims so you can focus on the road. No manual claims, fast payouts.
          </p>
          
          <div className="space-y-4">
            <div className="glass p-4 rounded-2xl flex items-center gap-4 border-white/5 bg-white/5">
              <span className="text-2xl">⚡</span>
              <div>
                <h4 className="font-bold text-white">Zero Maintenance</h4>
                <p className="text-xs text-brand-slate">Payouts trigger automatically based on verified data thresholds.</p>
              </div>
            </div>
            <div className="glass p-4 rounded-2xl flex items-center gap-4 border-white/5 bg-white/5">
              <span className="text-2xl">💸</span>
              <div>
                <h4 className="font-bold text-white">Instant UPI Transfers</h4>
                <p className="text-xs text-brand-slate">Funds arrive in your linked account within minutes of the trigger event.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Steps Container */}
      <div className="flex-1 flex flex-col p-6 pt-10 md:p-16 justify-center bg-[#07090F]">
        <div className="max-w-md mx-auto w-full flex flex-col h-full md:h-auto">
          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-brand-surface rounded-full mb-10 md:mb-12 overflow-hidden">
            <div 
              className="h-full bg-brand-indigo transition-all duration-300" 
              style={{ width: progressMap[step] }}
            ></div>
          </div>
          
          <div className="flex-1 flex flex-col justify-center">
            {step === 1 && (
              <div className="flex-1 flex flex-col animate-fade-slide-up">
                <h1 className="text-3xl md:text-4xl font-syne font-bold mb-4 leading-tight tracking-tight">
                  Protect Your<br/><span className="text-brand-indigo">Weekly Earnings</span>
                </h1>
                <p className="text-brand-slate text-base mb-8">
                  Get auto-payouts for extreme weather and unexpected platform downtime.
                </p>
                
                <label className="block text-xs font-bold text-brand-slate uppercase tracking-wider mb-3">
                  What's your name?
                </label>
                <input 
                  type="text" 
                  value={state.userName}
                  onChange={(e) => updateState({ userName: e.target.value })}
                  className="w-full bg-brand-surface border border-brand-border rounded-2xl px-5 py-4 text-white text-lg focus:outline-none focus:border-brand-indigo transition-colors placeholder:text-brand-slate/50" 
                  placeholder="e.g. Ravi Kumar" 
                  autoComplete="off" 
                  autoFocus 
                />
              </div>
            )}

            {step === 2 && (
              <div className="flex-1 flex flex-col animate-fade-slide-up">
                <h1 className="text-3xl md:text-4xl font-syne font-bold mb-4 leading-tight tracking-tight">
                  Where do you<br/>work?
                </h1>
                <p className="text-brand-slate text-base mb-8">
                  We use this to track local weather conditions and activate triggers.
                </p>
                
                <div className="grid grid-cols-2 gap-3">
                  {data.cities.map(c => (
                    <button 
                      key={c}
                      onClick={() => updateState({ city: c })} 
                      className={`px-5 py-4 rounded-xl border border-white/10 font-bold transition-all transform active:scale-95 text-base ${state.city === c ? 'bg-brand-indigo/20 border-brand-indigo/70 text-brand-indigo shadow-[0_0_15px_rgba(129,140,248,0.2)]' : 'glass text-brand-slate hover:bg-white/5'}`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="flex-1 flex flex-col animate-fade-slide-up">
                <h1 className="text-3xl md:text-4xl font-syne font-bold mb-4 leading-tight tracking-tight">
                  Select your<br/>platform
                </h1>
                <p className="text-brand-slate text-base mb-8">
                  You can link more platforms later to maximize coverage.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  {data.platforms.map(p => (
                    <button 
                      key={p.name}
                      onClick={() => updateState({ platform: p.name })} 
                      className={`flex flex-col items-center justify-center py-5 rounded-2xl border transition-all transform active:scale-95 ${state.platform === p.name ? 'glass-indigo border-brand-indigo shadow-[0_10px_25px_rgba(129,140,248,0.2)]' : 'glass border-white/5 opacity-80 hover:opacity-100'}`}
                    >
                      <span className="text-4xl mb-3 drop-shadow-md">{p.icon}</span>
                      <span className={`font-bold text-sm ${state.platform === p.name ? 'text-white' : 'text-brand-slate'}`}>
                        {p.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="mt-8 pb-4">
            <button 
              onClick={handleNext} 
              className={`w-full py-5 rounded-full bg-brand-indigo text-white font-bold text-lg transition-all duration-300 transform active:scale-[0.98] shadow-[0_5px_20px_rgba(129,140,248,0.3)] ${(step === 1 && !state.userName) ? 'opacity-50 cursor-not-allowed' : 'hover:brightness-110'}`}
            >
              {step === 3 ? 'Get Protected 🛡️' : 'Continue \u2192'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
