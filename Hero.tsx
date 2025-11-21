
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/1920/1080?random=1"
          alt="Mr. Beast epic scene"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-6">
        <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-tight">
          Redefining
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-500">
            Entertainment & Philanthropy
          </span>
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-300">
          The story of Jimmy Donaldson, the visionary creator who turned viral videos into a global force for good.
        </p>
      </div>
    </section>
  );
};

export default Hero;
