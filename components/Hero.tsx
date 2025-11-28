import React from 'react';
import { AppView } from '../types';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  setCurrentView: (view: AppView) => void;
}

const Hero: React.FC<HeroProps> = ({ setCurrentView }) => {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image - Placeholder for the "dark gritty" vibe */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/1920/1080?grayscale&blur=2" 
          alt="Atmospheric Background" 
          className="w-full h-full object-cover opacity-30 scale-105 animate-pulse-slow" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-fly-black via-fly-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-fly-black via-transparent to-fly-black"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl">
        <h2 className="text-zinc-500 tracking-[0.5em] text-sm md:text-base mb-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-100">
          EST. 2025 // SECTOR 9
        </h2>
        <h1 className="text-8xl md:text-[12rem] leading-none font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-800 tracking-tighter mix-blend-difference mb-8 animate-in zoom-in-50 duration-1000">
          FLYSHIT
        </h1>
        <p className="max-w-xl mx-auto text-zinc-400 text-lg md:text-xl font-light mb-10 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          Break expectations. Wear the rebellion. 
          <br/>Oversized silhouettes for the digital underground.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
          <button 
            onClick={() => setCurrentView(AppView.SHOP)}
            className="group relative px-8 py-4 bg-white text-black font-bold tracking-widest overflow-hidden transition-all hover:bg-zinc-200"
          >
            <span className="relative z-10 flex items-center">
              SHOP COLLECTION <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
          <button 
            onClick={() => setCurrentView(AppView.LAB)}
            className="px-8 py-4 border border-zinc-700 text-zinc-300 font-bold tracking-widest hover:text-white hover:border-fly-accent transition-colors"
          >
            CONCEPT LAB
          </button>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-10 hidden md:block text-xs text-zinc-600 font-mono">
        <p>COORDINATES: 34.0522° N, 118.2437° W</p>
        <p>SYSTEM STATUS: ONLINE</p>
      </div>
    </section>
  );
};

export default Hero;
