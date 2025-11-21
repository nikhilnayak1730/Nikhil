
import React from 'react';
import { GrowthDataPoint, Achievement, SocialLink } from './types';

// --- SVG Icons ---

const YoutubeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M2.5 17a24.12 24.12 0 0 1 0-10C2.5 6 7.5 4 12 4s9.5 2 9.5 3a24.12 24.12 0 0 1 0 10c0 1-4.5 3-9.5 3s-9.5-2-9.5-3z"></path><path d="m10 9 5 3-5 3z"></path></svg>
);

const TwitterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.9 3 7.1c-1.8 1.8-7 3.8-13 3.8c-7 0-13-6-13-12.2c0-5.4 4.1-10.2 10-10.2c4.1 0 7 2.3 9 5.2c-2.3-.1-4.6-.9-7-2.3c-2.5 2.1-3 6.1 0 8.1c-1.5 1-4.5 1.5-6.5-1c.5 4.5 5 8.5 10 8.5c2.5 0 5-1.5 7-3.5c-1.5 1-2.5 2.5-4 3.5c2-1 4-3 4-5z"></path></svg>
);

const InstagramIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
);

const TiktokIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 12a4 4 0 1 0 4 4v-12a5 5 0 0 0-5-5v16"></path></svg>
);

const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>
);

const TreeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M10 10.766 12 4l2 6.766"/><path d="M12 22V8.837"/><path d="M15.863 15.06A4 4 0 0 1 12 16a4 4 0 0 1-3.863-.94"/><path d="M17 19.312a4 4 0 0 1-5 2.375a4 4 0 0 1-5-2.375"/><path d="M12 12.766V12.75"/></svg>
);

const GlobeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
);

const HeartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);

// --- Data ---

export const GROWTH_DATA: GrowthDataPoint[] = [
  { year: '2016', subscribers: 1_000_000 },
  { year: '2017', subscribers: 5_000_000 },
  { year: '2018', subscribers: 12_000_000 },
  { year: '2019', subscribers: 25_000_000 },
  { year: '2020', subscribers: 48_000_000 },
  { year: '2021', subscribers: 87_000_000 },
  { year: '2022', subscribers: 120_000_000 },
  { year: '2023', subscribers: 225_000_000 },
  { year: '2024', subscribers: 285_000_000 },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    year: '2019',
    title: '#TeamTrees Initiative',
    description: 'Co-founded a collaborative fundraiser that raised over $20 million to plant 20 million trees.',
    icon: <TreeIcon className="w-8 h-8 text-green-400" />,
  },
  {
    year: '2020',
    title: 'Creator of the Year',
    description: 'Won the Streamy Award for Creator of the Year for the first of four consecutive times.',
    icon: <TrophyIcon className="w-8 h-8 text-amber-400" />,
  },
  {
    year: '2021',
    title: 'Beast Philanthropy',
    description: 'Launched a separate charity channel and organization to run a food bank and distribute aid.',
    icon: <HeartIcon className="w-8 h-8 text-red-400" />,
  },
  {
    year: '2022',
    title: '#TeamSeas Initiative',
    description: 'Co-founded another fundraiser that raised over $30 million to remove 30 million pounds of ocean waste.',
    icon: <GlobeIcon className="w-8 h-8 text-sky-400" />,
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'YouTube', url: 'https://www.youtube.com/MrBeast', icon: YoutubeIcon },
  { name: 'Twitter', url: 'https://twitter.com/MrBeast', icon: TwitterIcon },
  { name: 'Instagram', url: 'https://www.instagram.com/mrbeast', icon: InstagramIcon },
  { name: 'TikTok', url: 'https://www.tiktok.com/@mrbeast', icon: TiktokIcon },
];
