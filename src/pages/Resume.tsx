import React from 'react';
import { Download, FileText, ExternalLink, Printer, Globe } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Container, Section } from '@/src/components/ui/Layout';

export const Resume = () => {
  return (
    <div className="pt-24 md:pt-32">
      <Section padding="lg">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-16 md:mb-24">
            <div className="max-w-2xl">
              <p className="text-technical text-brand-600 font-extrabold mb-6">Credentials</p>
              <h1 className="text-hero mb-8">Work experience <br /> at a glance.</h1>
              <p className="text-xl text-text-muted leading-relaxed font-medium">
                 A curated summary of my professional trajectory, core competencies, and the strategic impact I've delivered through product excellence.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4">
               <Button size="lg" className="gap-3 h-16 rounded-16">
                 <Download size={20} /> Download PDF
               </Button>
               <Button variant="secondary" size="lg" className="gap-3 h-16 rounded-16 border-2">
                 <Printer size={20} /> Print Manifest
               </Button>
            </div>
          </div>

          {/* Resume Preview */}
          <div className="bg-surface rounded-40 p-8 md:p-14 lg:p-16 shadow-2xl border border-border-main relative group overflow-hidden">
             {/* Glossy Overlay */}
             <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Mini Sidebar */}
                <div className="lg:col-span-4 space-y-12">
                   <div>
                      <h2 className="text-4xl font-heading font-bold mb-3 tracking-tighter">Shaif Alam</h2>
                      <p className="text-brand-600 font-mono text-sm uppercase tracking-widest font-extrabold">UI/UX Strategy Lead</p>
                   </div>

                   <div className="space-y-6">
                      <h4 className="text-technical text-[10px] opacity-60 border-b border-border-main pb-2 uppercase tracking-widest font-bold">Contact Channel</h4>
                      <ul className="space-y-3 text-base font-medium">
                         <li className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-12 bg-bg-subtle flex items-center justify-center text-brand-600 border border-border-main"><FileText size={16} /></span>
                            itsshaif4u@gmail.com
                         </li>
                         <li className="flex items-center gap-3">
                            <span className="w-10 h-10 rounded-12 bg-bg-subtle flex items-center justify-center text-brand-600 border border-border-main"><Globe size={16} /></span>
                            www.shaifalam.design
                         </li>
                      </ul>
                   </div>

                   <div className="space-y-6">
                      <h4 className="text-technical text-[10px] opacity-60 border-b border-border-main pb-2 uppercase tracking-widest font-bold">Core Stack</h4>
                      <div className="flex flex-wrap gap-2">
                         {['Product Strategy', 'UI Systems', 'User Research', 'Prototyping', 'Product Audit', 'Accessibility', 'Case Studies'].map(s => (
                           <span key={s} className="px-3 py-1 bg-bg-subtle rounded-8 text-xs font-bold border border-border-main">{s}</span>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-6">
                      <h4 className="text-technical text-[10px] opacity-60 border-b border-border-main pb-2 uppercase tracking-widest font-bold">Dialects</h4>
                      <ul className="space-y-3 text-base font-medium">
                         <li className="flex justify-between items-center"><span>English</span> <span className="text-brand-600 font-extrabold px-3 py-1 bg-brand-600/5 rounded-full text-xs">Full Proficiency</span></li>
                         <li className="flex justify-between items-center"><span>Hindi</span> <span className="text-brand-600 font-extrabold px-3 py-1 bg-brand-600/5 rounded-full text-xs">Native</span></li>
                      </ul>
                   </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-8 space-y-16">
                   <div className="space-y-10">
                      <h3 className="text-3xl font-heading font-bold border-l-8 border-brand-600 pl-6 leading-none">Experience</h3>
                      
                      <div className="space-y-12">
                         {[
                           {
                             title: 'Senior UI/UX Designer',
                             company: 'Visionary Tech',
                             date: '2022 — Present',
                             points: [
                               'Architected an enterprise fintech dashboard reducing user friction by 18% through data-driven refinement.',
                               'Pioneered a semantic design system adopted by 3 cross-functional product teams.',
                               'Led comprehensive accessibility audits ensuring WCAG 2.1 compliance across global platforms.'
                             ]
                           },
                           {
                             title: 'Product Designer',
                             company: 'Design Flow Studio',
                             date: '2020 — 2022',
                             points: [
                               'Managed 50+ user research sessions to architect trust-focused matchmaking patterns.',
                               'Transformed 4 mobile applications from initial napkin-sketch to production-ready scale.',
                               'Collaborated with founding teams to define product vision and roadmap strategies.'
                             ]
                           }
                         ].map((work, i) => (
                           <div key={i} className="space-y-4 group/work">
                              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                                 <h4 className="text-2xl font-bold group-hover/work:text-brand-600 transition-colors uppercase tracking-tight">{work.title}</h4>
                                 <span className="text-technical font-bold px-4 py-1 bg-bg-subtle rounded-full border border-border-main">{work.date}</span>
                              </div>
                              <p className="text-brand-600 font-extrabold text-lg flex items-center gap-2">
                                <span className="w-3 h-0.5 bg-brand-600" /> {work.company}
                              </p>
                              <ul className="space-y-3 list-none pl-0 text-base text-text-muted font-medium">
                                 {work.points.map((p, j) => (
                                    <li key={j} className="flex gap-3">
                                       <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-brand-600 mt-2.5" />
                                       <span className="leading-relaxed">{p}</span>
                                    </li>
                                 ))}
                              </ul>
                           </div>
                         ))}
                      </div>
                   </div>

                   <div className="space-y-8">
                      <h3 className="text-3xl font-heading font-bold border-l-8 border-brand-600 pl-6 leading-none">Formative Education</h3>
                      <div className="space-y-4">
                         <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                            <h4 className="text-2xl font-bold uppercase tracking-tight">Bachelor of Integrated Design (UI/UX)</h4>
                            <span className="text-technical font-bold px-4 py-1 bg-bg-subtle rounded-full border border-border-main">2014 — 2018</span>
                         </div>
                         <p className="text-brand-600 font-extrabold text-lg">University of Creative Arts & Tech</p>
                      </div>
                   </div>
                </div>
             </div>
             
             {/* External Action */}
             <div className="mt-20 flex justify-center pt-12 border-t border-border-main/50">
                <Button variant="secondary" className="px-16 h-16 rounded-16 gap-3 border-2 font-extrabold shadow-xl hover:shadow-glow">
                   Access Full Credentials <ExternalLink size={20} />
                </Button>
             </div>
          </div>
        </Container>
      </Section>
    </div>
  );
};
