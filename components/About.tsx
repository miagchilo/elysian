import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="mission" className="bg-black text-white relative border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        
        {/* Left: Content */}
        <div className="p-12 md:p-24 lg:border-r border-white/5 flex flex-col justify-center">
          <span className="text-[10px] tracking-[0.3em] text-zinc-500 uppercase mb-8">01 — The Ethos</span>
          <h2 className="text-4xl md:text-6xl font-extralight mb-12 leading-tight">
            Minimalism <br />
            <span className="text-zinc-600">is the ultimate sophistication.</span>
          </h2>
          <div className="space-y-8 text-zinc-400 font-light leading-relaxed max-w-md">
            <p>
              In a world of noise, ELYSIAN offers silence. In a world of excess, we offer essence.
            </p>
            <p>
              We are a brotherhood of modern ascetics—men who value quality over quantity, depth over breadth, and authentic connection over social posturing.
            </p>
          </div>
        </div>

        {/* Right: Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2" id="values">
          <Pillar 
            number="01"
            title="Clarity"
            description="Clear mind, clear purpose. Removing the superfluous to focus on the essential."
            borderRight
            borderBottom
          />
          <Pillar 
            number="02"
            title="Aesthetics"
            description="Living life as an art form. Cultivating beauty in environment, body, and spirit."
            borderBottom
          />
          <Pillar 
            number="03"
            title="Intellect"
            description="Discourse that challenges and expands. A sanctuary for the curious mind."
            borderRight
          />
          <Pillar 
            number="04"
            title="Brotherhood"
            description="A bond forged in shared values and mutual respect. Iron sharpens iron."
          />
        </div>
      </div>
    </section>
  );
};

interface PillarProps {
  number: string;
  title: string;
  description: string;
  borderRight?: boolean;
  borderBottom?: boolean;
}

const Pillar: React.FC<PillarProps> = ({ number, title, description, borderRight, borderBottom }) => (
  <div className={`
    p-12 md:p-16 flex flex-col justify-between h-full hover:bg-zinc-900/30 transition-colors duration-500
    ${borderRight ? 'lg:border-r border-white/5' : ''}
    ${borderBottom ? 'border-b border-white/5' : ''}
  `}>
    <span className="text-xs font-mono text-zinc-700 mb-8">{number}</span>
    <div>
      <h3 className="text-lg font-normal tracking-[0.1em] text-white mb-4 uppercase">{title}</h3>
      <p className="text-sm text-zinc-500 font-light leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);