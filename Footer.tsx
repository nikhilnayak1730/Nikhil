
import React from 'react';
import { SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950/50 border-t border-slate-800">
      <div className="container mx-auto px-6 py-12 text-center">
        <div className="flex justify-center items-center space-x-6 mb-6">
            {SOCIAL_LINKS.map((social) => (
                <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-slate-400 hover:text-sky-400 transition-colors duration-300"
                >
                <social.icon className="w-7 h-7" />
                </a>
            ))}
        </div>
        <p className="text-slate-500 text-sm">
          &copy; {currentYear} Mr. Beast Portfolio. All Rights Reserved.
        </p>
        <p className="text-slate-600 text-xs mt-2">
          This is an unofficial fan-made portfolio for informational purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
