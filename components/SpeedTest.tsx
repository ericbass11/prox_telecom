
import React, { useState } from 'react';
import { Gauge, RefreshCw, Activity } from 'lucide-react';

const SpeedTest: React.FC = () => {
  const [testing, setTesting] = useState(false);
  const [speed, setSpeed] = useState(0);
  const [ping, setPing] = useState(0);

  const runTest = () => {
    setTesting(true);
    setSpeed(0);
    setPing(0);

    let current = 0;
    const target = 940 + Math.random() * 60;
    const interval = setInterval(() => {
      current += (target - current) * 0.08;
      setSpeed(Math.floor(current));
      setPing(Math.floor(Math.random() * 3) + 1);
      
      if (Math.floor(current) >= Math.floor(target) - 2) {
        setSpeed(Math.floor(target));
        setTesting(false);
        clearInterval(interval);
      }
    }, 50);
  };

  return (
    <section className="py-32 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[4rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row">
          <div className="md:w-1/2 p-12 md:p-20 bg-slate-900 text-white space-y-8 flex flex-col justify-center">
            <div className="inline-flex items-center space-x-2 bg-prox p-3 rounded-2xl w-fit">
              <Activity size={24} />
            </div>
            <h3 className="text-5xl font-black leading-tight">Experiência<br />Ultra Real.</h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              Não aceite conexões instáveis. A PROX entrega exatamente o que você contrata. Teste agora nossa simulação de fibra ótica.
            </p>
            <button 
              onClick={runTest}
              disabled={testing}
              className={`group flex items-center justify-center space-x-4 px-10 py-6 rounded-2xl font-black text-xl transition-all ${testing ? 'bg-slate-800 text-slate-500' : 'bg-prox hover:bg-prox-dark text-white shadow-xl shadow-prox/30 hover:scale-105'}`}
            >
              {testing ? <RefreshCw className="animate-spin" /> : <Gauge className="group-hover:rotate-12 transition-transform" />}
              <span>{testing ? 'MEDINDO...' : 'INICIAR TESTE'}</span>
            </button>
          </div>

          <div className="md:w-1/2 p-12 md:p-20 flex flex-col items-center justify-center space-y-12">
            <div className="relative">
              {/* Circular Gauge */}
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-full border-[12px] border-slate-50 flex flex-col items-center justify-center relative">
                 <svg className="absolute inset-0 w-full h-full -rotate-90">
                   <circle 
                      cx="50%" cy="50%" r="46%" 
                      fill="none" stroke="#f1f5f9" strokeWidth="12" 
                    />
                   <circle 
                      cx="50%" cy="50%" r="46%" 
                      fill="none" stroke="#007448" strokeWidth="12" 
                      strokeDasharray="1000"
                      strokeDashoffset={1000 - (speed / 1000) * 1000 * 0.72} // Adjusted to fit 72% of circle for a cleaner look
                      strokeLinecap="round"
                      className="transition-all duration-150 ease-out"
                    />
                 </svg>

                 <div className="text-8xl font-black text-slate-900 leading-none">{speed}</div>
                 <div className="text-prox font-black tracking-[0.2em] text-sm uppercase mt-2">Mbps</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 w-full">
              <div className="text-center p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-1">Latência</div>
                <div className="text-3xl font-black text-slate-900">{ping || '--'}<span className="text-xs text-prox ml-1">MS</span></div>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-3xl border border-slate-100">
                <div className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-1">Estabilidade</div>
                <div className="text-3xl font-black text-slate-900">{speed > 0 ? '99.9' : '--'}<span className="text-xs text-prox ml-1">%</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpeedTest;
