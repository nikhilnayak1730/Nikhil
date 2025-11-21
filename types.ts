
import React from 'react';

export interface GrowthDataPoint {
  year: string;
  subscribers: number;
}

export interface Achievement {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}
