// Fix: Import React to make React.ReactNode available.
import React from 'react';

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface PricingTier {
  level: string;
  price: string;
  priceDetails: string;
  features: string[];
  isFeatured: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatar: React.ReactNode;
  logo: React.ReactNode;
}
