import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react';
import { Container, Section } from '@/src/components/ui/Layout';

const experiences = [
  {
    company: 'Visionary Tech',
    role: 'Senior UI/UX Designer',
    period: '2022 - Present',
    desc: 'Leading product design for enterprise dashboards and financial tools. Established a modular design system used across 3 major products.'
  },
  {
    company: 'Design Flow Studio',
    role: 'Product Designer',
    period: '2020 - 2022',
    desc: 'Collaborated with international clients to build trust-focused mobile experiences. Focused on user research and high-fidelity prototyping.'
  },
  {
    company: 'Creative Waves',
    role: 'Junior UI Designer',
    period: '2018 - 2020',
    desc: 'Developed visual identities and marketing interfaces. Learned the fundamentals of grid systems and accessibility standards.'
  }
];

export const About = () => {
  return (
    <div className="pt-24 lg:pt-32">
      <Section padding="lg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
             <div className="relative group">
                 <div className="aspect-[4/5] rounded-[48px] overflow-hidden bg-bg-subtle border-[10px] border-bg-base shadow-2xl relative z-10 transition-all duration-700 hover:shadow-glow hover:-translate-y-2">
                   <img 
                     src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
                     alt="Shaif Alam" 
                     className="w-full h-full object-cover"
                     referrerPolicy="no-referrer"
                   />
                </div>
                <div className="absolute -bottom-10 -right-10 p-10 bg-brand-600 text-white rounded-32 shadow-glow hidden md:block z-20 border-b-4 border-brand-700">
                   <p className="text-5xl font-bold mb-1">05+</p>
                   <p className="text-technical font-bold uppercase tracking-widest opacity-80">Years of Impact</p>
                </div>
             </div>

             <div>
                <p className="text-technical text-brand-600 font-extrabold mb-6">Manifesto</p>
                <h1 className="text-hero mb-10 leading-tight">Designing product systems, <br /> not just surfaces.</h1>
                <div className="space-y-8 text-xl text-text-muted leading-relaxed font-medium">
                   <p>
                      I’m Shaif Alam, a UI/UX Designer driven by the synergy of business logic and human psychology. I don't just build interfaces; I architect systems that solve significant problems at scale.
                   </p>
                   <p>
                      Over the last half-decade, I've partnered with startups and enterprise leaders to transform complex friction into fluid digital experiences. My approach is rooted in product-level rigor—researching, auditing, and pivoting until the design resonates.
                   </p>
                   <p>
                      Currently exploring the intersection of AI-driven interfaces and traditional design systems, aiming to build the next generation of resilient digital products.
                   </p>
                </div>
             </div>
          </div>
        </Container>
      </Section>

      <Section padding="lg" className="bg-bg-subtle">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
             <div className="lg:col-span-1">
                <p className="text-technical text-brand-600 font-extrabold mb-6">Lineage</p>
                <h2 className="text-h2 mb-8 font-bold leading-tight">Experience & Academic Foundation</h2>
                <p className="text-xl text-text-muted leading-relaxed">
                   A timeline of professional evolution and strategic value delivery across diverse industries.
                </p>
             </div>

             <div className="lg:col-span-2 space-y-16">
                <div className="space-y-12">
                   <div className="flex items-center gap-4 mb-10">
                      <div className="w-12 h-12 bg-brand-600/10 rounded-12 flex items-center justify-center text-brand-600">
                        <Briefcase size={24} />
                      </div>
                      <h3 className="text-3xl font-bold">Professional Trajectory</h3>
                   </div>
                   <div className="space-y-10">
                      {experiences.map((exp, i) => (
                        <div key={i} className="relative pl-10 border-l-4 border-border-main pb-10 last:pb-0 group">
                           <div className="absolute top-0 left-[-10px] w-4 h-4 rounded-full bg-brand-600 border-4 border-bg-base transition-transform group-hover:scale-150" />
                           <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-3">
                              <h4 className="font-bold text-2xl group-hover:text-brand-600 transition-colors uppercase tracking-tight">{exp.role}</h4>
                              <span className="text-technical font-bold px-4 py-1 bg-surface rounded-full border-2 border-border-main">{exp.period}</span>
                           </div>
                           <p className="text-brand-600 font-extrabold text-lg mb-4">{exp.company}</p>
                           <p className="text-text-muted text-lg leading-relaxed max-w-2xl">{exp.desc}</p>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-12 border-t border-border-main">
                   <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-brand-600/10 rounded-12 flex items-center justify-center text-brand-600">
                        <GraduationCap size={24} />
                      </div>
                      <h3 className="text-3xl font-bold">Education</h3>
                   </div>
                   <div className="p-8 bg-surface rounded-32 border-2 border-border-main shadow-sm hover:shadow-xl transition-all">
                      <h4 className="font-bold text-2xl mb-2">Bachelor of Integrated Design (UI/UX)</h4>
                      <p className="text-brand-600 font-extrabold text-lg mb-4">University of Creative Arts & Tech</p>
                      <p className="text-lg text-text-muted leading-relaxed">Specialized in human-computer interaction, cognitive load optimization, and inclusive accessibility frameworks.</p>
                   </div>
                </div>
             </div>
          </div>
        </Container>
      </Section>

      <Section padding="lg">
         <Container>
            <div className="text-center mb-20 md:mb-24">
               <p className="text-technical text-brand-600 font-extrabold mb-6">Competencies</p>
               <h2 className="text-h1">The Strategic Toolkit</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               {[
                 { title: 'Strategic Research', items: ['User Interviews', 'Competitive Analysis', 'Heuristic Evaluation', 'Persona Mapping'] },
                 { title: 'Product Architecture', items: ['Information Architecture', 'User Flows', 'High-Fidelity Wireframing', 'Taxonomy Design'] },
                 { title: 'Systematic Interface', items: ['Design Systems', 'Advanced Typography', 'Semantic Color Theory', 'Iconography'] },
                 { title: 'Growth Design', items: ['Conversion Optimization', 'Product Lifecycle Audit', 'A/B Testing Methodology', 'UX Metrics'] },
               ].map((skill, i) => (
                 <div key={i} className="p-8 bg-bg-subtle rounded-32 border-2 border-border-main hover:border-brand-600 transition-all duration-500 group">
                    <h4 className="font-bold text-xl mb-6 group-hover:text-brand-600 transition-colors uppercase tracking-tight leading-tight">{skill.title}</h4>
                    <ul className="space-y-4">
                       {skill.items.map(item => (
                         <li key={item} className="flex items-center gap-3 text-base font-medium text-text-muted">
                            <CheckCircle2 size={18} className="text-brand-600 shrink-0" />
                            {item}
                         </li>
                       ))}
                    </ul>
                 </div>
               ))}
            </div>
         </Container>
      </Section>
    </div>
  );
};
