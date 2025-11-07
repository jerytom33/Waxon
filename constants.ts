import React from 'react';
import { Service, Stat, PricingTier, Testimonial } from './types';
import { 
    CodeIcon, MobileIcon, DatabaseIcon, BrainIcon, ServerIcon, ChatIcon, 
    LogoPlaceholder1, LogoPlaceholder2, LogoPlaceholder3, LogoPlaceholder4, LogoPlaceholder5,
    SarahLAvatar, MarkRAvatar, JaneDAvatar, 
    InnovateCoLogo, FutureSysLogo, DataForgeLogo 
} from './components/IconComponents';

export const NAV_LINKS = ['Features', 'Pricing', 'Services', 'Contact'];

export const TRUSTED_BY_LOGOS = [
  { name: 'Quantum Inc', icon: React.createElement(LogoPlaceholder1) },
  { name: 'Stellar Solutions', icon: React.createElement(LogoPlaceholder2) },
  { name: 'Apex Enterprises', icon: React.createElement(LogoPlaceholder3) },
  { name: 'Nexus Corp', icon: React.createElement(LogoPlaceholder4) },
  { name: 'Orbit Labs', icon: React.createElement(LogoPlaceholder5) },
]

export const STATS_DATA: Stat[] = [
  { value: '50K+', label: 'Happy Clients' },
  { value: '99.9%', label: 'Uptime' },
  { value: '500M+', label: 'Projects Completed' },
  { value: '180+', label: 'Countries Served' },
];

export const SERVICES_DATA: Service[] = [
  {
    // Fix: Use React.createElement instead of JSX in a .ts file.
    icon: React.createElement(CodeIcon),
    title: 'Website Development',
    description: 'Experience lightning-fast data processing with our advanced algorithms that handle complex workloads in a fraction of a second.',
  },
  {
    // Fix: Use React.createElement instead of JSX in a .ts file.
    icon: React.createElement(MobileIcon),
    title: 'Mobile App Development',
    description: 'AI-powered decision making that analyzes vast datasets to optimize collaboration and drives success with seemless integration.',
  },
  {
    // Fix: Use React.createElement instead of JSX in a .ts file.
    icon: React.createElement(DatabaseIcon),
    title: 'ERP & CRM Solutions',
    description: 'Break down geographical barriers, bringing remote teams into a shared space for real-time interaction and decision making.',
  },
  {
    // Fix: Use React.createElement instead of JSX in a .ts file.
    icon: React.createElement(ServerIcon),
    title: 'Hosting & Emails',
    description: 'Our robust quantum encryption methods that ensure your sensitive data is always protected against emerging cyber threats.',
  },
  {
    // Fix: Use React.createElement instead of JSX in a .ts file.
    icon: React.createElement(BrainIcon),
    title: 'LMS Solutions',
    description: 'All devices and workstreams across all platforms with zero latency for maximum team productivity and collaboration.',
  },
  {
    // Fix: Use React.createElement instead of JSX in a .ts file.
    icon: React.createElement(ChatIcon),
    title: 'AI Chatbots',
    description: 'Gain deeper insights into user engagement and cognitive loads to make more informed, data-driven decisions before they act.',
  },
];

export const PRICING_DATA: PricingTier[] = [
  {
    level: 'Initiate',
    price: '$49',
    priceDetails: 'per seat / month',
    features: [
      'Website Development',
      'Basic SEO',
      '1 Month Support',
      'Standard Security',
    ],
    isFeatured: false,
  },
  {
    level: 'Nexus',
    price: '$149',
    priceDetails: 'per seat / month',
    features: [
      'Web & Mobile Apps',
      'Advanced SEO & Analytics',
      'Unlimited Support',
      'Custom Integrations',
      'Dedicated Account Manager',
    ],
    isFeatured: true,
  },
  {
    level: 'Transcend',
    price: '$399',
    priceDetails: 'per seat / month',
    features: [
      'Full Enterprise Suite (ERP/CRM)',
      'AI & Chatbot Integration',
      'Cloud Hosting & DevOps',
      '24/7 Priority Support',
      'On-site Training',
    ],
    isFeatured: false,
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: "Waxon's solutions have revolutionized our workflow. The integration was seamless, and their support is top-notch. Our productivity has skyrocketed.",
    name: 'Sarah L.',
    role: 'CEO, InnovateCo',
    avatar: React.createElement(SarahLAvatar),
    logo: React.createElement(InnovateCoLogo),
  },
  {
    quote: "The team at Waxon is exceptional. They delivered a custom enterprise solution that exceeded all our expectations. A true partner in innovation.",
    name: 'Mark R.',
    role: 'CTO, FutureSys',
    avatar: React.createElement(MarkRAvatar),
    logo: React.createElement(FutureSysLogo),
  },
  {
    quote: "We've seen a tangible impact on our ROI since implementing their AI-driven analytics platform. The insights are invaluable for our strategic decisions.",
    name: 'Jane D.',
    role: 'Head of Data, DataForge',
    avatar: React.createElement(JaneDAvatar),
    logo: React.createElement(DataForgeLogo),
  },
];
