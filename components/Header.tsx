
import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className={`text-3xl font-black tracking-tighter transition-colors duration-500 ${isScrolled ? 'text-prox' : 'text-white'}`}>
            PROX<span className="font-light italic">telecom</span>
          </div>
        </div>

        <nav className="hidden lg:flex items-center space-x-10">
          {['Sobre', 'Planos', 'Cidades', 'Suporte'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className={`text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-all ${isScrolled ? 'text-slate-700' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center space-x-4">
          <a 
            href="https://wa.me/5500000000000" 
            className={`flex items-center space-x-2 px-6 py-3 rounded-full font-extrabold text-sm transition-all transform hover:scale-105 ${isScrolled ? 'bg-prox text-white shadow-xl shadow-prox/20' : 'bg-white text-prox shadow-xl'}`}
          >
            <Phone size={16} />
            <span>MINHA PROX</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
