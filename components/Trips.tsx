import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Trips: React.FC = () => {
  return (
    <section id="trips" className="bg-black text-white border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Header Block */}
        <div className="p-12 md:p-24 lg:border-r border-b lg:border-b-0 border-white/5 flex flex-col justify-center lg:min-h-[600px]">
           <div>
             <span className="text-[10px] tracking-[0.3em] text-zinc-500 uppercase mb-8 block">02 — Voyages</span>
             <h2 className="text-4xl md:text-6xl font-extralight mb-8 leading-tight">
                Global <br/>
                <span className="text-zinc-600">Retreats</span>
             </h2>
             <p className="text-zinc-400 font-light leading-relaxed max-w-sm mb-12">
                Curated experiences for the brotherhood. Disconnect from the noise, reconnect with the essential in the world's most evocative locations.
             </p>
             <button className="text-[10px] tracking-[0.2em] uppercase text-white border-b border-white pb-1 hover:text-zinc-400 hover:border-zinc-400 transition-colors w-max">
               View Full Itinerary
             </button>
           </div>
        </div>

        {/* Trips Grid */}
        <div className="grid grid-rows-2 h-full">
          <TripCard 
            location="Phuket, Thailand"
            title="The Eastern Sanctuary"
            dates="NOV 12 — 18, 2024"
            image="https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1938&auto=format&fit=crop"
          />
          <TripCard 
            location="Ibiza, Spain"
            title="Mediterranean Solstice"
            dates="JUN 20 — 26, 2025"
            image="https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1887&auto=format&fit=crop"
          />
        </div>
      </div>
    </section>
  );
};

const TripCard = ({ location, title, dates, image }: { location: string, title: string, dates: string, image: string }) => (
  <div className="relative group overflow-hidden border-b border-white/5 lg:last:border-b-0 min-h-[300px] lg:min-h-0">
    <img 
      src={image} 
      alt={title} 
      className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 transition-transform duration-1000 ease-out"
    />
    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
    
    <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <span className="text-[10px] tracking-[0.2em] uppercase text-zinc-300 border border-white/20 px-3 py-1 bg-black/30 backdrop-blur-md">{location}</span>
        <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-x-4 group-hover:translate-x-0">
           <ArrowUpRight className="w-4 h-4 text-white" />
        </div>
      </div>
      
      <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <span className="block text-[10px] tracking-[0.2em] text-zinc-400 uppercase mb-2">{dates}</span>
        <h3 className="text-2xl md:text-3xl font-light text-white tracking-wide">{title}</h3>
      </div>
    </div>
  </div>
);