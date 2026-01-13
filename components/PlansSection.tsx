
import React, { useState } from 'react';
import { PLANS_DATA } from '../constants';
import { City, Plan } from '../types';
import { Check, ArrowRight, Zap, Target, Smartphone, PhoneCall, Cpu, RefreshCcw, Briefcase } from 'lucide-react';

const PlansSection: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<City>(City.JAIBA);
  
  // Estados do Simulador
  const [simProfile, setSimProfile] = useState<'home' | 'gamer' | 'business'>('home');
  const [simCity, setSimCity] = useState<City>(City.JAIBA);
  const [isSimulating, setIsSimulating] = useState(false);
  const [recommendation, setRecommendation] = useState<Plan | null>(null);

  const filteredPlans = PLANS_DATA[selectedCity];

  const handleSimulate = () => {
    setIsSimulating(true);
    setRecommendation(null);

    // Simula um delay de processamento para UX
    setTimeout(() => {
      const cityPlans = PLANS_DATA[simCity];
      let foundPlan: Plan;

      if (simProfile === 'gamer' || simProfile === 'business') {
        // Para gamers e empresas, sempre o plano de 1000 Mega (maior performance)
        foundPlan = cityPlans.find(p => p.speed.includes('1000')) || cityPlans[cityPlans.length - 1];
      } else {
        // Para residencial, o plano intermediário (recomendado)
        foundPlan = cityPlans.find(p => p.recommended) || cityPlans[0];
      }

      setRecommendation(foundPlan);
      setIsSimulating(false);
    }, 800);
  };

  return (
    <section id="planos" className="py-16 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-20">
          <div className="max-w-2xl space-y-3 md:space-y-4 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start space-x-2 text-prox font-black tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-xs uppercase">
              <span className="w-8 md:w-10 h-[2px] bg-prox"></span>
              <span>Nossos Planos</span>
            </div>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">Escolha sua velocidade.</h3>
            <p className="text-lg md:text-xl text-slate-500 font-medium">Planos sob medida para Jaíba e Verdelândia.</p>
          </div>
          
          <div className="flex p-1 bg-slate-100 rounded-2xl w-full md:w-auto">
            <button 
              onClick={() => setSelectedCity(City.JAIBA)}
              className={`flex-1 md:flex-none px-6 md:px-10 py-3 md:py-4 rounded-xl font-black text-xs md:text-sm transition-all ${selectedCity === City.JAIBA ? 'bg-prox text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'}`}
            >
              JAÍBA
            </button>
            <button 
              onClick={() => setSelectedCity(City.VERDELANDIA)}
              className={`flex-1 md:flex-none px-6 md:px-10 py-3 md:py-4 rounded-xl font-black text-xs md:text-sm transition-all ${selectedCity === City.VERDELANDIA ? 'bg-prox text-white shadow-lg' : 'text-slate-500 hover:text-slate-900'}`}
            >
              VERDELÂNDIA
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
          {filteredPlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-10 transition-all duration-500 border-2 ${plan.recommended ? 'border-prox shadow-2xl shadow-prox/10 lg:scale-105 z-10' : 'border-slate-100 shadow-lg hover:border-prox/30'}`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-prox text-white px-6 md:px-8 py-1.5 md:py-2 rounded-full text-[10px] md:text-xs font-black shadow-xl tracking-widest flex items-center space-x-2 whitespace-nowrap">
                  <Zap size={12} className="fill-current" />
                  <span>MAIS BUSCADO</span>
                </div>
              )}

              <div className="mb-8 md:mb-10 text-center">
                <div className="inline-block p-3 md:p-4 bg-slate-50 rounded-2xl md:rounded-3xl mb-4 md:mb-6">
                   {plan.tag === 'GAMER' ? <Target className="text-orange-500 w-6 h-6 md:w-8 md:h-8" /> : <Zap className="text-prox w-6 h-6 md:w-8 md:h-8" />}
                </div>
                <h4 className="text-4xl md:text-5xl font-black text-slate-900 mb-1">{plan.speed}</h4>
                <p className="text-slate-400 font-bold tracking-widest text-[10px] md:text-xs uppercase">{plan.name}</p>
              </div>

              <div className="mb-8 md:mb-10 flex flex-col items-center">
                <div className="flex items-start">
                  <span className="text-slate-400 text-lg md:text-xl font-black mt-1 md:mt-2 mr-1">R$</span>
                  <span className="text-6xl md:text-7xl font-black text-slate-900">{plan.price.split(',')[0]}</span>
                  <div className="flex flex-col mt-1 md:mt-2 ml-1">
                    <span className="text-slate-900 font-black text-lg md:text-xl">,{plan.price.split(',')[1]}</span>
                    <span className="text-slate-400 font-bold text-[10px] uppercase tracking-tighter">MÊS</span>
                  </div>
                </div>
                <div className="mt-4 bg-prox-light text-prox px-4 md:px-6 py-1.5 md:py-2 rounded-full font-black text-[10px] md:text-xs tracking-widest uppercase">
                  1º MÊS GRÁTIS 🎁
                </div>
              </div>

              <div className="space-y-4 md:space-y-5 mb-8 md:mb-12">
                {plan.features.map((feat, i) => (
                  <div key={i} className="flex items-center space-x-3 md:space-x-4">
                    <div className="w-5 h-5 md:w-6 md:h-6 bg-prox-light rounded-full flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-prox font-black" />
                    </div>
                    <span className="text-slate-600 font-semibold text-sm md:text-base">{feat}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-5 md:py-6 rounded-2xl font-black text-base md:text-lg transition-all active:scale-95 flex items-center justify-center space-x-3 ${plan.recommended ? 'bg-orange-500 text-white shadow-xl shadow-orange-500/30' : 'bg-prox text-white shadow-xl shadow-prox/30'}`}>
                <span>ASSINAR AGORA</span>
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 md:mt-32">
           <div className="bg-slate-900 rounded-[2.5rem] md:rounded-[4rem] p-8 md:p-20 text-white relative overflow-hidden">
             <div className="absolute -top-20 -right-20 w-80 h-80 bg-prox rounded-full blur-[150px] opacity-30"></div>
             
             <div className="relative z-10 grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
               <div className="space-y-6 md:space-y-8 text-center md:text-left">
                 <h3 className="text-3xl md:text-5xl font-black leading-tight">Ainda mais<br className="hidden md:block" /> serviços para você.</h3>
                 <p className="text-slate-400 text-lg md:text-xl font-medium">Soluções completas para sua casa ou negócio.</p>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6">
                    {[
                      { icon: <Smartphone size={24} />, title: "App PROX", desc: "Gestão total no celular." },
                      { icon: <PhoneCall size={24} />, title: "Fixo Digital", desc: "Telefonia sem fios." },
                      { icon: <Cpu size={24} />, title: "Wi-Fi 6 Giga", desc: "A tecnologia mais avançada." }
                    ].map((s, idx) => (
                      <div key={idx} className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-6 bg-white/5 md:bg-transparent p-4 md:p-0 rounded-2xl">
                        <div className="bg-white/10 p-3 md:p-4 rounded-xl md:rounded-2xl text-prox">{s.icon}</div>
                        <div>
                          <h5 className="font-bold text-base md:text-lg">{s.title}</h5>
                          <p className="text-slate-400 text-xs md:text-sm">{s.desc}</p>
                        </div>
                      </div>
                    ))}
                 </div>
               </div>
               
               <div className="bg-white rounded-[2rem] md:rounded-[3rem] p-6 md:p-12 text-slate-900 shadow-2xl transition-all duration-500">
                  {recommendation ? (
                    <div className="animate-fade-in space-y-8">
                       <div className="flex items-center space-x-4 mb-4">
                         <button onClick={() => setRecommendation(null)} className="text-slate-400 hover:text-prox transition-colors">
                            <ArrowRight className="rotate-180" size={24} />
                         </button>
                         <h4 className="text-2xl md:text-3xl font-black">Nossa Indicação</h4>
                       </div>
                       
                       <div className="bg-slate-50 p-8 rounded-3xl border-2 border-prox relative overflow-hidden">
                          <div className="absolute top-0 right-0 bg-prox text-white px-4 py-1 rounded-bl-2xl text-[10px] font-black uppercase tracking-widest">
                            Ideal para você
                          </div>
                          <div className="text-prox font-black text-sm uppercase mb-2">
                            {simProfile === 'business' ? 'EMPRESARIAL' : recommendation.tag}
                          </div>
                          <div className="text-5xl font-black mb-1">{recommendation.speed}</div>
                          <div className="text-slate-500 font-bold mb-6">{recommendation.name}</div>
                          <div className="flex items-end space-x-1 mb-8">
                             <span className="text-4xl font-black">R${recommendation.price}</span>
                             <span className="text-slate-400 font-bold text-sm mb-1">/mês</span>
                          </div>
                          <button 
                            className="w-full bg-prox text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-prox/20 hover:scale-[1.02] transition-all flex items-center justify-center space-x-3"
                            onClick={() => window.open(`https://wa.me/5500000000000?text=Olá! O simulador PROX indicou o plano ${recommendation.speed} para meu perfil ${simProfile === 'business' ? 'Empresarial' : 'Residencial'}. Quero assinar!`, '_blank')}
                          >
                            <span>ASSINAR AGORA</span>
                            <ArrowRight size={20} />
                          </button>
                       </div>
                       <button 
                        onClick={() => setRecommendation(null)}
                        className="w-full text-center text-slate-400 font-bold text-sm hover:text-prox transition-colors"
                       >
                         Refazer simulação
                       </button>
                    </div>
                  ) : (
                    <>
                      <h4 className="text-2xl md:text-3xl font-black mb-4 md:mb-6">Simulador de Plano</h4>
                      <p className="text-slate-500 text-sm md:text-base mb-8 md:mb-10">Encontre a conexão ideal para o seu perfil.</p>
                      
                      <div className="space-y-6">
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Perfil de Uso</label>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <button 
                              onClick={() => setSimProfile('home')}
                              className={`w-full p-4 rounded-xl md:rounded-2xl border-2 font-bold text-xs md:text-sm transition-all ${simProfile === 'home' ? 'border-prox bg-prox-light text-prox' : 'border-slate-100 text-slate-500 hover:border-prox/30'}`}
                            >
                              Residencial
                            </button>
                            <button 
                              onClick={() => setSimProfile('gamer')}
                              className={`w-full p-4 rounded-xl md:rounded-2xl border-2 font-bold text-xs md:text-sm transition-all ${simProfile === 'gamer' ? 'border-prox bg-prox-light text-prox' : 'border-slate-100 text-slate-500 hover:border-prox/30'}`}
                            >
                              Gamer / 4K
                            </button>
                            <button 
                              onClick={() => setSimProfile('business')}
                              className={`w-full p-4 rounded-xl md:rounded-2xl border-2 font-bold text-xs md:text-sm transition-all ${simProfile === 'business' ? 'border-prox bg-prox-light text-prox' : 'border-slate-100 text-slate-500 hover:border-prox/30'}`}
                            >
                              Empresarial
                            </button>
                          </div>
                        </div>
                        
                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 block">Sua Cidade</label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <button 
                              onClick={() => setSimCity(City.JAIBA)}
                              className={`w-full p-4 rounded-xl md:rounded-2xl border-2 font-bold text-xs md:text-sm transition-all ${simCity === City.JAIBA ? 'border-prox bg-prox-light text-prox' : 'border-slate-100 text-slate-500 hover:border-prox/30'}`}
                            >
                              Jaíba
                            </button>
                            <button 
                              onClick={() => setSimCity(City.VERDELANDIA)}
                              className={`w-full p-4 rounded-xl md:rounded-2xl border-2 font-bold text-xs md:text-sm transition-all ${simCity === City.VERDELANDIA ? 'border-prox bg-prox-light text-prox' : 'border-slate-100 text-slate-500 hover:border-prox/30'}`}
                            >
                              Verdelândia
                            </button>
                          </div>
                        </div>

                        <button 
                          onClick={handleSimulate}
                          disabled={isSimulating}
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 md:py-6 rounded-2xl font-black text-lg md:text-xl transition-all shadow-xl shadow-orange-500/20 mt-4 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                        >
                          {isSimulating ? (
                            <>
                              <RefreshCcw className="animate-spin" size={24} />
                              <span>ANALISANDO...</span>
                            </>
                          ) : (
                            <span>VER RECOMENDAÇÃO</span>
                          )}
                        </button>
                      </div>
                    </>
                  )}
               </div>
             </div>
           </div>
        </div>
      </div>
      
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default PlansSection;
