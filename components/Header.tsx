import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onJoinClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onJoinClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-black/50 backdrop-blur-md border-b border-white/5 transition-all duration-500">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center cursor-pointer group"
          >
            <span className="text-xl font-medium tracking-[0.25em] text-white group-hover:text-zinc-300 transition-colors">ELYSIAN</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            <button onClick={() => scrollToSection('mission')} className="text-zinc-500 hover:text-white transition-colors text-[10px] tracking-[0.2em] uppercase">Ethos</button>
            <button onClick={() => scrollToSection('trips')} className="text-zinc-500 hover:text-white transition-colors text-[10px] tracking-[0.2em] uppercase">Voyages</button>
            <button onClick={() => scrollToSection('values')} className="text-zinc-500 hover:text-white transition-colors text-[10px] tracking-[0.2em] uppercase">Pillars</button>
            <button onClick={() => scrollToSection('faq')} className="text-zinc-500 hover:text-white transition-colors text-[10px] tracking-[0.2em] uppercase">Inquiries</button>
            <button 
              onClick={onJoinClick}
              className="text-white border border-white/20 hover:border-white hover:bg-white hover:text-black px-8 py-3 text-[10px] tracking-[0.2em] uppercase transition-all duration-500"
            >
              Apply
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-white hover:text-zinc-400 transition-colors">
              {isMenuOpen ? <X className="w-5 h-5 stroke-[1]" /> : <Menu className="w-5 h-5 stroke-[1]" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-b border-zinc-900">
          <div className="px-6 py-8 space-y-4">
            <button onClick={() => scrollToSection('mission')} className="block w-full text-left py-2 text-xs tracking-[0.2em] font-light text-zinc-400 hover:text-white">ETHOS</button>
            <button onClick={() => scrollToSection('trips')} className="block w-full text-left py-2 text-xs tracking-[0.2em] font-light text-zinc-400 hover:text-white">VOYAGES</button>
            <button onClick={() => scrollToSection('values')} className="block w-full text-left py-2 text-xs tracking-[0.2em] font-light text-zinc-400 hover:text-white">PILLARS</button>
            <button onClick={() => scrollToSection('faq')} className="block w-full text-left py-2 text-xs tracking-[0.2em] font-light text-zinc-400 hover:text-white">INQUIRIES</button>
            <button 
              onClick={() => {
                setIsMenuOpen(false);
                onJoinClick();
              }}
              className="w-full mt-8 bg-white text-black px-4 py-4 text-xs font-medium tracking-[0.2em] uppercase"
            >
              Apply
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};