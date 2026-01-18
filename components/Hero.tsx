import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onJoinClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onJoinClick }) => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      
      {/* Background - Desaturated, High Contrast */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1505238680356-667803448bb6?q=80&w=2070&auto=format&fit=crop" 
          alt="Minimalist Architecture" 
          className="w-full h-full object-cover opacity-40 grayscale"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_100%)]"></div>
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-8 flex flex-col items-center text-center pt-24">
        
        <div className="flex flex-col items-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
           <span className="text-[10px] tracking-[0.4em] text-zinc-400 uppercase mb-4">The Private Society</span>
           <div className="w-[1px] h-12 bg-zinc-800"></div>
        </div>

        <h1 className="text-6xl md:text-9xl font-extralight text-white mb-8 tracking-tight leading-none animate-in fade-in slide-in-from-bottom-8 duration-1000">
          DESIGN YOUR <br />
          <span className="font-medium text-white">LEGACY</span>
        </h1>

        <p className="max-w-xl text-lg md:text-xl font-extralight text-zinc-400 mb-16 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-150 tracking-wide">
          A brotherhood for the architect of his own life. <br className="hidden md:block"/>
          Curated. Exclusive. Essential.
        </p>

        <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <Button onClick={onJoinClick} variant="primary">
            Request Access
          </Button>
          <Button onClick={() => document.getElementById('mission')?.scrollIntoView({ behavior: 'smooth' })} variant="ghost" className="text-xs">
            Explore Ethos <ArrowRight className="w-3 h-3 ml-2" />
          </Button>
        </div>
      </div>
      
      {/* Bottom ticker */}
      <div className="absolute bottom-0 left-0 w-full border-t border-white/5 py-6 px-8 hidden md:flex justify-between text-[10px] tracking-[0.2em] text-zinc-600 uppercase">
        <span>Est. MMXXIV</span>
        <span>Global / Remote / Physical</span>
        <span>Members Only</span>
      </div>
    </div>
  );
};