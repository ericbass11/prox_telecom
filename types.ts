

import React from 'react';

export interface Plan {
  id: string;
  name: string;
  speed: string;
  price: string;
  features: string[];
  recommended?: boolean;
  tag: 'FIBRA' | 'GAMER' | 'FAMÍLIA';
}

export enum City {
  JAIBA = 'Jaíba',
  VERDELANDIA = 'Verdelândia'
}

export interface ValueItem {
  // Fix: Added React import and changed icon type to React.ReactNode to resolve the "Cannot find namespace 'JSX'" error
  icon: React.ReactNode;
  title: string;
  description: string;
}
