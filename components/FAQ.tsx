import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export const FAQ: React.FC = () => {
  return (
    <section id="faq" className="py-32 bg-black border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        <div className="lg:col-span-4">
          <span className="text-[10px] tracking-[0.3em] text-zinc-500 uppercase block mb-4">03 — Inquiries</span>
          <h2 className="text-3xl font-light text-white mb-6">Common Questions</h2>
          <p className="text-zinc-500 font-light text-sm max-w-xs">Understanding the structure of our private society.</p>
        </div>
        
        <div className="lg:col-span-8">
          <div className="space-y-0 divide-y divide-zinc-900 border-t border-b border-zinc-900">
            <FAQItem 
              question="Is ELYSIAN exclusive?" 
              answer="Yes. We strictly maintain a high standard for membership to ensure the integrity of the brotherhood."
            />
            <FAQItem 
              question="What is the philosophy?" 
              answer="We believe in the cultivation of the self through discipline, aesthetics, and meaningful connection."
            />
            <FAQItem 
              question="How do I join?" 
              answer="Access is by application only. Founding memberships are complimentary but strictly vetted."
            />
            <FAQItem 
              question="Is privacy guaranteed?" 
              answer="We operate with absolute discretion. Your data and identity are protected."
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="group">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left focus:outline-none transition-all"
      >
        <span className={`text-sm tracking-[0.1em] uppercase transition-colors duration-300 ${isOpen ? 'text-white' : 'text-zinc-400 group-hover:text-white'}`}>{question}</span>
        {isOpen ? (
          <Minus className="w-3 h-3 text-white flex-shrink-0" />
        ) : (
          <Plus className="w-3 h-3 text-zinc-600 group-hover:text-white flex-shrink-0 transition-colors" />
        )}
      </button>
      
      <div 
        className={`text-zinc-500 font-light text-sm leading-relaxed overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-32 pb-8' : 'max-h-0'}`}
      >
        <div className="max-w-2xl">
        {answer}
        </div>
      </div>
    </div>
  );
};