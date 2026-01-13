
import React from 'react';
import { VALUES } from '../constants';
import { ArrowUpRight, History } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-32 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex items-center space-x-2 text-prox font-black tracking-[0.3em] text-xs uppercase">
                <span className="w-10 h-[2px] bg-prox"></span>
                <span>Nossa Essência</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Mais que internet,<br />é <span className="text-prox underline decoration-prox-light decoration-8 underline-offset-4">proximidade</span> real.
              </h2>
            </div>
            
            <p className="text-xl text-slate-600 leading-relaxed font-medium">
              A <span className="text-prox font-bold">PROX Telecom</span> é o próximo passo na evolução da <span className="text-purple-600 font-bold">Plim Telecom</span>. Nascemos em Minas para transformar a forma como Jaíba e Verdelândia se conectam com o mundo.
            </p>

            <div className="grid sm:grid-cols-1 gap-6">
              {VALUES.map((val, idx) => (
                <div key={idx} className="flex items-start space-x-6 group p-6 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-500 border border-transparent hover:border-slate-100">
                  <div className="flex-shrink-0 w-16 h-16 bg-prox-light rounded-2xl flex items-center justify-center text-prox group-hover:bg-prox group-hover:text-white transition-all duration-500">
                    {val.icon}
                  </div>
                  <div>
                    <h4 className="font-black text-xl text-slate-900 mb-2">{val.title}</h4>
                    <p className="text-slate-500 leading-relaxed">{val.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <button className="flex items-center space-x-3 text-prox font-black group">
                <span className="text-lg">Conheça nossa infraestrutura</span>
                <div className="bg-prox-light p-2 rounded-full group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                  <ArrowUpRight size={20} />
                </div>
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-white p-10 rounded-[3rem] shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <div className="bg-prox p-3 rounded-2xl text-white shadow-lg shadow-prox/20">
                    <History size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-xl">Nossa Evolução</h4>
                    <p className="text-sm text-slate-400">Plim ➡️ PROX</p>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-center space-x-6">
                   <div className="w-20 h-20 rounded-2xl bg-slate-100 flex-shrink-0 flex items-center justify-center">
                     <span className="text-slate-400 font-bold italic">2009</span>
                   </div>
                   <div className="flex-1">
                     <div className="font-bold text-slate-900">Plim Telecom</div>
                     <p className="text-sm text-slate-500">Fundação focada em levar o primeiro sinal de rádio à zona rural.</p>
                   </div>
                </div>
                
                <div className="w-px h-12 bg-slate-200 ml-10"></div>

                <div className="flex items-center space-x-6">
                   <div className="w-20 h-20 rounded-2xl bg-prox-light flex-shrink-0 flex items-center justify-center border-2 border-prox">
                     <span className="text-prox font-black italic">Hoje</span>
                   </div>
                   <div className="flex-1">
                     <div className="font-black text-prox">PROX Telecom</div>
                     <p className="text-sm text-slate-500">Ultra Fibra Ótica, Wi-Fi 6 e suporte 100% humano para todos.</p>
                   </div>
                </div>
              </div>

              <div className="mt-12 overflow-hidden rounded-3xl">
                <img 
                  src="https://images.unsplash.com/photo-1573166364524-d9dbfd8bbf83?auto=format&fit=crop&q=80&w=800" 
                  alt="Equipe PROX" 
                  className="w-full h-48 object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500 rounded-full blur-[80px] opacity-20"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-prox rounded-full blur-[80px] opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
