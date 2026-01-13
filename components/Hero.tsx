
import React, { useState, useEffect } from 'react';
import { Wifi, ChevronRight, Clock, MapPin } from 'lucide-react';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(3600);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-prox">
      {/* Abstract Background elements - cleaner and more professional */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[120%] bg-prox-dark rounded-full blur-[120px] opacity-40"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[100%] bg-white/5 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 text-white space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/20">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              <span className="text-xs font-black uppercase tracking-[0.2em]">Ultra Fibra em Jaíba & Verdelândia</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter">
              CONEXÃO <span className="text-emerald-300">HUMANA.</span><br />
              VELOCIDADE <span className="relative">
                REAL.
                <svg className="absolute -bottom-2 left-0 w-full" height="12" viewBox="0 0 400 12" fill="none">
                  <path d="M4 8C100 2 200 2 396 8" stroke="#f97316" strokeWidth="8" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            <p className="text-xl md:text-2xl font-medium text-white/90 max-w-xl leading-relaxed">
              O futuro da sua conexão chegou. Internet estável e suporte local que valoriza você. Planos a partir de <span className="font-black text-white text-3xl">R$89,99/mês.</span>
            </p>

            <div className="flex flex-wrap items-center gap-6 pt-4">
              <button 
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="group relative bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-2xl font-black text-xl transition-all shadow-2xl shadow-orange-500/30 flex items-center space-x-4"
              >
                <span>ASSINAR AGORA</span>
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                
                {isHovered && (
                  <div className="absolute -top-14 left-1/2 -translate-x-1/2 bg-white text-prox p-2 rounded-lg text-xs font-bold shadow-2xl flex items-center space-x-2 border-b-2 border-orange-500 whitespace-nowrap">
                    <Clock size={14} className="text-orange-500" />
                    <span>OFERTA EXPIRA EM: {formatTime(timeLeft)}</span>
                  </div>
                )}
              </button>

              <div className="flex items-center space-x-4 bg-white/5 backdrop-blur-sm p-4 rounded-2xl border border-white/10">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/40?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-prox" alt="User" />
                  ))}
                </div>
                <div className="text-sm">
                  <div className="font-bold">1º MÊS GRÁTIS</div>
                  <div className="text-white/60">Para novos assinantes</div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative hidden lg:block">
            <div className="relative z-10 animate-float">
               <div className="absolute -inset-10 bg-emerald-500/20 blur-[100px] rounded-full"></div>
               <div className="relative bg-white p-4 rounded-5xl shadow-2xl overflow-hidden transform rotate-2">
                 <img 
                   src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800" 
                   alt="Conectividade" 
                   className="rounded-4xl w-full object-cover aspect-[4/5]"
                 />
                 <div className="absolute bottom-10 left-10 right-10 bg-prox/90 backdrop-blur-xl p-6 rounded-3xl border border-white/20 text-white shadow-2xl">
                    <div className="flex items-center space-x-4 mb-2">
                      <div className="bg-white/20 p-2 rounded-full"><Wifi size={24} /></div>
                      <span className="font-black text-2xl tracking-tighter">1000 MEGA</span>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-widest text-white/70">A tecnologia Wi-Fi 6 que sua casa merece.</p>
                 </div>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-50 to-transparent"></div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;
