import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Trips } from './components/Trips';
import { FAQ } from './components/FAQ';
import { CTA } from './components/CTA';
import { SignUpForm } from './components/SignUpForm';

export default function App() {
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black">
      <Header onJoinClick={() => setShowSignUp(true)} />
      
      <main>
        <Hero onJoinClick={() => setShowSignUp(true)} />
        <About />
        <Trips />
        <FAQ />
        <CTA onJoinClick={() => setShowSignUp(true)} />

        <footer className="border-t border-white/10 bg-black py-16">
          <div className="max-w-[1400px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row justify-between items-start md:items-center">
             <div className="mb-8 md:mb-0">
               <span className="text-white text-xl font-medium tracking-[0.2em] uppercase">ELYSIAN</span>
               <p className="text-[10px] text-zinc-600 mt-2 tracking-[0.3em] uppercase">Est. MMXXIV</p>
             </div>
             <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-12 text-zinc-500 text-[10px] tracking-[0.2em] uppercase">
               <a href="#" className="hover:text-white transition-colors">Ethos</a>
               <a href="#" className="hover:text-white transition-colors">Legal</a>
               <a href="#" className="hover:text-white transition-colors">Contact</a>
             </div>
          </div>
        </footer>
      </main>

      {showSignUp && (
        <SignUpForm onClose={() => setShowSignUp(false)} />
      )}
    </div>
  );
}