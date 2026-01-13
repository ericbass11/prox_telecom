
import React, { useState } from 'react';
// Added Activity to the imports to fix the missing reference error
import { MessageCircle, X, Send, Phone, Activity } from 'lucide-react';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="bg-white rounded-[2.5rem] shadow-2xl w-80 md:w-96 overflow-hidden animate-fade-in border border-slate-100 flex flex-col">
          <div className="bg-prox p-8 text-white flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center font-black text-2xl">
                PX
              </div>
              <div>
                <h4 className="font-black text-lg">Suporte PROX</h4>
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/70">Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/20 rounded-xl transition-colors">
              <X size={24} />
            </button>
          </div>
          
          <div className="p-8 h-80 overflow-y-auto bg-slate-50 space-y-6">
            <div className="bg-white p-5 rounded-3xl rounded-tl-none shadow-sm text-sm font-medium border border-slate-100 max-w-[90%] text-slate-700 leading-relaxed">
              Olá! Como a PROX pode te ajudar hoje? Escolha uma das opções abaixo:
            </div>
            
            <div className="space-y-3">
              {[
                { label: "Quero assinar agora", icon: <MessageCircle size={14} /> },
                { label: "Segunda via de fatura", icon: <Activity size={14} /> },
                { label: "Falar com atendente", icon: <Phone size={14} /> }
              ].map((opt, i) => (
                <button key={i} className="w-full text-left p-4 bg-white hover:bg-prox hover:text-white border border-slate-100 rounded-2xl text-sm font-bold transition-all flex items-center justify-between group">
                  <span>{opt.label}</span>
                  <div className="text-prox group-hover:text-white opacity-40 group-hover:opacity-100 transition-all">
                    {opt.icon}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 bg-white border-t border-slate-100 flex items-center space-x-3">
            <input 
              type="text" 
              placeholder="Digite sua dúvida..." 
              className="flex-1 bg-slate-50 p-4 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-prox/20 border border-transparent focus:border-prox/20 transition-all"
            />
            <button className="p-4 bg-prox text-white rounded-2xl hover:bg-prox-dark transition-all shadow-lg shadow-prox/20">
              <Send size={20} />
            </button>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-prox hover:bg-prox-dark text-white p-6 rounded-3xl shadow-2xl shadow-prox/40 transform hover:scale-110 transition-all flex items-center space-x-3 group overflow-hidden"
        >
          <div className="pulse-ring absolute inset-0"></div>
          <MessageCircle size={32} className="relative z-10" />
          <span className="font-black text-sm tracking-widest uppercase relative z-10 hidden md:block">Suporte</span>
        </button>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default Chatbot;
