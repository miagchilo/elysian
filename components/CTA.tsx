import React from 'react';
import { Button } from './ui/Button';

interface CTAProps {
  onJoinClick: () => void;
}

export const CTA: React.FC<CTAProps> = ({ onJoinClick }) => {
  return (
    <section className="py-48 bg-black relative border-t border-white/5 flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-5xl md:text-8xl font-thin text-white mb-12 tracking-tight">
        JOIN THE <br/> <span className="font-medium">FEW</span>
      </h2>
      <Button 
        onClick={onJoinClick} 
        variant="primary"
        className="px-12 py-5"
      >
        Apply for Membership
      </Button>
      <p className="mt-12 text-[10px] tracking-[0.3em] text-zinc-600 uppercase">
        Limited Intake · Global Access
      </p>
    </section>
  );
};