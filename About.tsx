
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              From Gamer to Global Icon
            </h3>
            <p className="text-slate-400 mb-4 leading-relaxed">
              Jimmy Donaldson, better known as MrBeast, started his YouTube journey in 2012 at just 13 years old. Initially creating gaming videos, he pivoted to attention-grabbing stunts and philanthropic challenges that captivated millions.
            </p>
            <p className="text-slate-400 leading-relaxed">
              His unique blend of high-stakes entertainment and large-scale charity has not only earned him the title of the most-subscribed individual on YouTube but has also pioneered a new genre of content creation where generosity is the main event.
            </p>
          </div>
          <div className="order-1 md:order-2">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-sky-500/20 transform hover:scale-105 transition-transform duration-500">
              <img
                src="https://picsum.photos/600/600?random=2"
                alt="Portrait of Mr. Beast"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
