export interface CaseStudyData {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  heroImage: string;
  stats: { label: string; value: string }[];
  problem: string;
  context: string;
  solution: string;
  sections: {
    title: string;
    content: string;
    image?: string;
  }[];
  process: string[];
  reflection: string;
}

export const caseStudies: Record<string, CaseStudyData> = {
  'finance-pulse': {
    slug: 'finance-pulse',
    title: 'Finance Pulse',
    tagline: 'Simplifying financial decision-making at scale.',
    category: 'Fintech Dashboard',
    heroImage: 'https://images.unsplash.com/photo-1611974717525-587aa2d59ac5?auto=format&fit=crop&q=80&w=2000',
    stats: [
      { label: 'Efficiency Lift', value: '+35%' },
      { label: 'Data Accuracy', value: '99.9%' },
      { label: 'User Rating', value: '4.9/5' }
    ],
    problem: 'Managing multiple financial accounts and tracking real-time market data was overwhelming for mid-level investors, leading to poor decision speed and data fatigue.',
    context: 'Investors needed a unified view that prioritized actionable insights over raw data points. The goal was to reduce the cognitive load of financial monitoring.',
    solution: 'We built a modular grid system that allows users to customize their view based on their primary investment vehicles. The system uses visual hierarchy to flag account anomalies instantly.',
    sections: [
      {
        title: 'The Dashboard Architecture',
        content: 'The core challenge was organizing over 50 different data points without clutter. I implemented a hierarchical layout using a 12-column grid to ensure information density remained manageable.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200'
      },
      {
        title: 'Design System for Scale',
        content: 'I developed a comprehensive UI library with themeable components. This included custom charting primitives using D3 and standard UI tokens for consistent spacing and typography.',
        image: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=1200'
      }
    ],
    process: ['User Interviews', 'Wireframing', 'Prototyping', 'Usability Testing'],
    reflection: 'This project underscored the importance of constraints. By limiting the number of top-level metrics, we actually increased the value perceived by the power users.'
  },
  'nikahkaro': {
    slug: 'nikahkaro',
    title: 'NikahKaro',
    tagline: 'Where trust becomes the product.',
    category: 'Matching Mobile App',
    heroImage: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=2000',
    stats: [
      { label: 'Trust Rating', value: '92%' },
      { label: 'Verification Rate', value: '88%' },
      { label: 'Match Success', value: '14%' }
    ],
    problem: 'Existing matchmaking platforms in Southeast Asia struggled with profile authenticity, leading to high user anxiety and low platform trust.',
    context: 'Trust is the most critical variable in matchmaking. The platform needed to balance open discovery with strict privacy controls and verification protocols.',
    solution: 'A "Trust-First" architecture that rewards verified profiles with higher visibility and introduces family-participatory features to align with cultural expectations.',
    sections: [
      {
        title: 'The Verification Flow',
        content: 'Developing a verification flow that felt secure but not invasive was key. I designed a tiered verification system that uses biometrics and manual document review.',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1200'
      },
      {
        title: 'Privacy by Design',
        content: 'Users can control exactly who sees their photos and contact details. I built a comprehensive permissions matrix that empowers women specifically in the matching process.',
        image: 'https://images.unsplash.com/photo-1512428559083-a401a30c9550?auto=format&fit=crop&q=80&w=1200'
      }
    ],
    process: ['Behavioral Research', 'Mobile Prototyping', 'Privacy Audit', 'Beta Testing'],
    reflection: 'Matching is as much about cultural nuance as it is about UI. Designing for trust required a deep understanding of family dynamics and privacy anxieties.'
  },
  'ux-audit': {
    slug: 'ux-audit',
    title: 'UX Audit & Strategy',
    tagline: 'Diagnosing friction before users feel it.',
    category: 'Product Analysis',
    heroImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000',
    stats: [
      { label: 'Retention Lift', value: '+22%' },
      { label: 'Onboarding Speed', value: '2x' },
      { label: 'User Complaints', value: '-30%' }
    ],
    problem: 'A B2B SaaS platform was seeing high drop-off rates during the initial setup phase. The interface was functional but lacked clear success paths.',
    context: 'Functional products often suffer from feature bloat. The audit aimed to identify cognitive load hotspots and streamline the onboarding funnel.',
    solution: 'A full-scale heuristic evaluation followed by a prioritized roadmap of corrections. We implemented a "Success Milestone" system that guides users through setup.',
    sections: [
      {
        title: 'Mapping the Friction',
        content: 'I analyzed user session recordings to identify where users paused or got trapped. The audit revealed that 40% of users were failing at the data-import step.',
        image: 'https://images.unsplash.com/photo-1510936111840-65e151ad71bb?auto=format&fit=crop&q=80&w=1200'
      },
      {
        title: 'The Implementation Roadmap',
        content: 'Recommendations were mapped by "Impact vs. Effort" to give the engineering team a clear path to improvement. We saw immediate lift in the first 30 days post-launch.',
        image: 'https://images.unsplash.com/photo-1454165833222-d1d2265f776b?auto=format&fit=crop&q=80&w=1200'
      }
    ],
    process: ['Heuristic Review', 'Funnel Analysis', 'Session Audits', 'Strategy Roadmap'],
    reflection: 'Auditing is about being an objective voice for the user. Sometimes the best design work is removing features rather than adding them.'
  },
  'health-hub': {
    slug: 'health-hub',
    title: 'Health Hub',
    tagline: 'Bridging the healthcare gap with resilient architecture.',
    category: 'Telemedicine Research',
    heroImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2000',
    stats: [
      { label: 'Patient Reach', value: '1.2M' },
      { label: 'App Rating', value: '4.8/5' },
      { label: 'Latency Drop', value: '-60%' }
    ],
    problem: 'People in remote, low-bandwidth regions lacked access to specialized medical advice, often relying on outdated or unreliable local information.',
    context: 'The primary constraint was connectivity. The solution needed to function on 2G/3G networks while providing a high-confidence medical consultation experience.',
    solution: 'A lightweight telemedicine platform with an offline-first architecture and an icon-driven, low-language-barrier interface for universal accessibility.',
    sections: [
      {
        title: 'Optimizing for Constraints',
        content: 'I focused on minimizing the vertical height of pages and optimizing asset delivery. Using a localized data-sync model, patients can draft their symptoms offline and sync them in seconds when a connection is available.',
        image: 'https://images.unsplash.com/photo-1504813184591-01592fd03cf7?auto=format&fit=crop&q=80&w=1200'
      },
      {
        title: 'Iconography & Trust',
        content: 'Because the target audience spoke diverse dialects, we developed a proprietary medical iconography system. This ensured that critical features were understood instantly without heavy text reliance.',
        image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200'
      }
    ],
    process: ['Field Research', 'Low-bandwidth Tests', 'Visual Taxonomy', 'Beta Launch'],
    reflection: 'Designing for remote users taught me to value performance as much as aesthetics. Every kilobyte saved was a second of faster access to healthcare for someone in need.'
  }
};
