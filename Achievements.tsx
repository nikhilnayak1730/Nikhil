
import React from 'react';
import { ACHIEVEMENTS } from '../constants';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Milestones & Philanthropy
          </h3>
          <p className="max-w-3xl mx-auto text-slate-400 mb-16">
            Key moments that defined his career and showcased his commitment to making a positive impact on the world.
          </p>
        </div>

        <div className="relative wrap overflow-hidden p-10 h-full">
          <div className="absolute border-opacity-20 border-slate-700 h-full border" style={{ left: '50%' }}></div>

          {ACHIEVEMENTS.map((item, index) => (
            <div key={index} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
              <div className="order-1 w-5/12"></div>
              <div className="z-20 flex items-center order-1 bg-slate-800 shadow-xl w-12 h-12 rounded-full">
                 <div className="mx-auto text-white">
                  {item.icon}
                 </div>
              </div>
              <div className="order-1 bg-slate-800 rounded-lg shadow-xl w-5/12 px-6 py-4 border border-slate-700 hover:border-sky-500 transition-colors duration-300">
                <p className="mb-2 text-sm font-semibold text-sky-400">{item.year}</p>
                <h4 className="font-bold text-lg text-white mb-2">{item.title}</h4>
                <p className="text-sm leading-snug tracking-wide text-slate-400">
                  {item.description}
                </p>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Achievements;
