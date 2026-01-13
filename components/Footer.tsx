
import React from 'react';
import { Facebook, Instagram, Youtube, MapPin, Mail, Phone, ChevronRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-16 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-prox via-orange-500 to-prox"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 mb-24">
          <div className="lg:col-span-5 space-y-10">
            <div className="text-5xl font-black tracking-tighter text-prox">
              PROX<span className="font-light italic text-white">telecom</span>
            </div>
            <p className="text-slate-400 text-xl font-medium leading-relaxed max-w-md">
              A conexão que aproxima as pessoas em Jaíba e Verdelândia. Evoluímos para levar você mais longe.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center hover:bg-prox hover:text-white transition-all transform hover:-translate-y-1 border border-white/10">
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-lg font-black mb-8 tracking-widest uppercase text-prox">Menu</h4>
            <ul className="space-y-4 font-bold text-slate-300">
              <li><a href="#" className="flex items-center space-x-2 hover:text-white group"><ChevronRight size={14} className="text-prox opacity-0 group-hover:opacity-100 transition-all" /><span>Início</span></a></li>
              <li><a href="#sobre" className="flex items-center space-x-2 hover:text-white group"><ChevronRight size={14} className="text-prox opacity-0 group-hover:opacity-100 transition-all" /><span>Sobre Nós</span></a></li>
              <li><a href="#planos" className="flex items-center space-x-2 hover:text-white group"><ChevronRight size={14} className="text-prox opacity-0 group-hover:opacity-100 transition-all" /><span>Nossos Planos</span></a></li>
              <li><a href="#" className="flex items-center space-x-2 hover:text-white group"><ChevronRight size={14} className="text-prox opacity-0 group-hover:opacity-100 transition-all" /><span>Minha PROX</span></a></li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white/5 backdrop-blur-sm p-10 rounded-[3rem] border border-white/10">
            <h4 className="text-2xl font-black mb-8">Atendimento Local</h4>
            <div className="space-y-8">
              <div className="flex items-start space-x-6">
                <div className="bg-prox p-4 rounded-2xl"><MapPin size={24} /></div>
                <div>
                  <div className="font-black text-lg">Unidade Jaíba</div>
                  <p className="text-slate-400">Av. Principal, 1234 - Centro</p>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="bg-orange-500 p-4 rounded-2xl"><Phone size={24} /></div>
                <div>
                  <div className="font-black text-lg">Central de Vendas</div>
                  <p className="text-slate-400">0800 123 4567</p>
                  <p className="text-prox font-bold mt-1">(38) 99999-0000</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-500 text-sm font-bold">
          <p>© {new Date().getFullYear()} PROX Telecom. Provedor de Internet em Minas Gerais.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-prox transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-prox transition-colors">Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
