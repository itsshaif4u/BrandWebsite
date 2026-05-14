import React from 'react';
import { Search, Compass, PenTool, Rocket, ArrowRight } from 'lucide-react';
import { Container, Section } from '@/src/components/ui/Layout';

const steps = [
  {
    icon: <Search className="text-blue-500" size={32} />,
    title: '01. Discover & Research',
    tagline: 'Understanding the constraints.',
    desc: 'I start by diving deep into the problem. This includes stakeholder interviews, user research, and market analysis to identify the real pain points.',
    methods: ['Stakeholder Interviews', 'User Research', 'Competitive Audit', 'Data Analysis'],
    deliverables: ['Research Report', 'User Personas', 'Problem Statement']
  },
  {
    icon: <Compass className="text-yellow-500" size={32} />,
    title: '02. Define & Strategize',
    tagline: 'Structuring the solution.',
    desc: 'Next, I map out the product architecture. We define the information hierarchy and user flows that will enable the most efficient path to success.',
    methods: ['Information Architecture', 'User Flows', 'Feature Prioritization', 'Sitemap'],
    deliverables: ['IA Map', 'Project Brief', 'Low-fidelity Wireframes']
  },
  {
    icon: <PenTool className="text-brand-primary" size={32} />,
    title: '03. Design & Prototype',
    tagline: 'Visualizing the vision.',
    desc: 'This is where ideas take shape. I build scalable design systems and high-fidelity prototypes that balance aesthetic polish with functional rigor.',
    methods: ['Design Systems', 'UI Design', 'Interaction Design', 'Rapid Prototyping'],
    deliverables: ['Style Guide', 'Hi-fi Screens', 'Interactive Prototype']
  },
  {
    icon: <Rocket className="text-green-500" size={32} />,
    title: '04. Deliver & Iterate',
    tagline: 'Launching and evolving.',
    desc: 'I ensure a smooth handoff to engineering and monitor performance through usability testing and metrics to find opportunities for continuous improvement.',
    methods: ['Developer Handoff', 'Usability Testing', 'Product Monitoring', 'Refinement'],
    deliverables: ['Asset Package', 'Testing Report', 'Post-launch Roadmap']
  }
];

export const Process = () => {
  return (
    <div className="pt-24 lg:pt-32">
      <Section padding="xl">
        <Container>
          <div className="max-w-3xl mb-20 md:mb-24">
            <p className="text-technical text-brand-600 font-extrabold mb-6 uppercase tracking-widest">Methodology</p>
            <h1 className="text-hero mb-10 leading-tight">A product-first design process.</h1>
            <p className="text-xl md:text-2xl text-text-muted leading-relaxed font-medium">
               Design is not a linear sprint; it's a strategic loop. I use a structured framework that ensures every pixel is backed by evidence and serves a business purpose.
            </p>
          </div>

          <div className="space-y-10">
            {steps.map((step, i) => (
              <div key={i} className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12 lg:p-14 bg-surface rounded-48 border-2 border-border-main glow-hover shadow-sm hover:shadow-2xl transition-all duration-700">
                <div className="lg:col-span-1">
                   <div className="w-16 h-16 bg-bg-subtle border-2 border-border-main rounded-24 flex items-center justify-center shadow-sm">
                      {step.icon}
                   </div>
                </div>

                <div className="lg:col-span-6">
                   <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 group-hover:text-brand-600 transition-colors tracking-tight">{step.title}</h2>
                   <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-600 font-extrabold mb-6 transition-all">{step.tagline}</p>
                   <p className="text-lg text-text-muted mb-8 leading-relaxed font-medium">
                      {step.desc}
                   </p>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-8 pt-8 lg:pt-0 border-t-2 lg:border-t-0 lg:border-l-2 border-border-main">
                   <div className="pl-0 lg:pl-12">
                      <h4 className="text-technical text-[10px] uppercase font-extrabold opacity-60 mb-6 tracking-widest">Methods</h4>
                      <ul className="space-y-3">
                         {step.methods.map(m => (
                           <li key={m} className="text-base font-bold flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-600 shrink-0" />
                              {m}
                           </li>
                         ))}
                      </ul>
                   </div>
                   <div className="pl-0 md:pl-8">
                      <h4 className="text-technical text-[10px] uppercase font-extrabold opacity-60 mb-6 tracking-widest">Deliverables</h4>
                      <ul className="space-y-3">
                         {step.deliverables.map(d => (
                           <li key={d} className="text-base text-text-muted flex items-center gap-2 font-medium">
                              <ArrowRight size={16} className="text-brand-600" />
                              {d}
                           </li>
                         ))}
                      </ul>
                   </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
};
