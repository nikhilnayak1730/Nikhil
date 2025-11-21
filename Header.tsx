
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/50 backdrop-blur-lg">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white">
          <span className="text-sky-400">Mr.</span>Beast
        </h1>
        <div className="flex items-center space-x-4">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              className="text-slate-400 hover:text-sky-400 transition-colors duration-300"
            >
              <social.icon className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>
       <div className="h-px bg-gradient-to-r from-transparent via-sky-500 to-transparent"></div>
    </header>
  );
};

export default Header;
