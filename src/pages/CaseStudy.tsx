import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, CheckCircle2, ChevronRight, Share2 } from 'lucide-react';
import { caseStudies } from '@/src/data/caseStudies';
import { Button } from '@/src/components/ui/Button';
import { Container, Section } from '@/src/components/ui/Layout';

export const CaseStudy = () => {
  const { slug } = useParams();
  const data = slug ? caseStudies[slug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!data) {
    return (
      <Section className="pt-40 text-center">
        <Container>
          <h1 className="text-h1 mb-10">Asset not found.</h1>
          <Button asChild size="lg">
            <Link to="/projects">Return to Pipeline</Link>
          </Button>
        </Container>
      </Section>
    );
  }

  return (
    <div className="pt-24 lg:pt-32">
      {/* Hero Header */}
      <Section padding="lg" className="bg-bg-subtle relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-600/5 blur-[120px] pointer-events-none" />
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Link to="/projects" className="inline-flex items-center gap-3 text-brand-600 text-technical font-extrabold mb-10 group">
                <ArrowLeft size={18} className="group-hover:-translate-x-2 transition-transform" /> ALL CASE STUDIES
              </Link>
              <h1 className="text-hero mb-8 leading-tight">{data.title}</h1>
              <p className="text-2xl md:text-3xl text-text-muted mb-12 font-medium leading-relaxed">
                {data.tagline}
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-6 md:gap-16 border-t-2 border-border-main pt-16">
                 <div className="text-center">
                    <p className="text-technical text-[10px] opacity-60 mb-3 uppercase tracking-widest font-extrabold">Industry</p>
                    <p className="font-bold text-xl">{data.category}</p>
                 </div>
                 <div className="w-px h-12 bg-border-main hidden md:block" />
                 <div className="text-center">
                    <p className="text-technical text-[10px] opacity-60 mb-3 uppercase tracking-widest font-extrabold">Taxonomy</p>
                    <p className="font-bold text-xl">{data.process.length} Stages</p>
                 </div>
                 <div className="w-px h-12 bg-border-main hidden md:block" />
                 <div className="text-center">
                    <p className="text-technical text-[10px] opacity-60 mb-3 uppercase tracking-widest font-extrabold">Investment</p>
                    <p className="font-bold text-xl">~8 min read</p>
                 </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* Hero Image */}
      <div className="relative -mt-20 md:-mt-32 z-10 px-6 max-w-7xl mx-auto">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.2, duration: 1 }}
           className="aspect-[21/9] rounded-[64px] overflow-hidden shadow-[0_48px_80px_-16px_rgba(0,0,0,0.3)] border-8 border-bg-base"
        >
          <img src={data.heroImage} alt={data.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </motion.div>
      </div>

      {/* Metrics Strip */}
      <Section padding="lg">
         <Container>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
               {data.stats.map((stat, i) => (
                 <div key={i} className="p-10 bg-surface rounded-[40px] border-2 border-border-main text-center shadow-sm hover:shadow-xl transition-all group">
                    <p className="text-5xl md:text-6xl font-bold mb-4 text-brand-600 group-hover:scale-110 transition-transform cursor-default">{stat.value}</p>
                    <p className="text-technical font-extrabold uppercase tracking-widest text-text-muted">{stat.label}</p>
                 </div>
               ))}
            </div>
         </Container>
      </Section>

      {/* Core Problem & Context */}
      <Section padding="lg">
         <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32">
               <div className="lg:col-span-4">
                  <div className="sticky top-32 space-y-16">
                     <div>
                        <h4 className="text-technical text-brand-600 font-extrabold mb-10 border-b-2 border-brand-600/20 pb-4 uppercase tracking-widest">The Strategy</h4>
                        <ul className="space-y-6">
                           {data.process.map(p => (
                             <li key={p} className="flex items-start gap-4 text-lg font-bold">
                                <CheckCircle2 size={24} className="text-brand-600 shrink-0 mt-0.5" />
                                {p}
                             </li>
                           ))}
                        </ul>
                     </div>
                     <div className="pt-16 border-t border-border-main">
                        <Button variant="secondary" className="w-full h-16 rounded-24 border-2 gap-3 shadow-sm hover:shadow-glow">
                           <Share2 size={20} /> Distribute Study
                        </Button>
                     </div>
                  </div>
               </div>

               <div className="lg:col-span-8 space-y-32">
                  <div id="overview" className="space-y-12">
                     <h2 className="text-h2 leading-none">Systemic Overview</h2>
                     <div className="space-y-12 text-xl text-text-muted leading-relaxed font-medium">
                        <div className="space-y-4">
                            <p className="text-technical font-extrabold text-brand-600 uppercase tracking-widest text-sm">01. Problem Matrix</p>
                            <p className="text-text-main text-2xl font-bold leading-tight">{data.problem}</p>
                        </div>
                        <div className="space-y-4">
                            <p className="text-technical font-extrabold text-brand-600 uppercase tracking-widest text-sm">02. Operational Context</p>
                            <p>{data.context}</p>
                        </div>
                        <div className="space-y-4">
                            <p className="text-technical font-extrabold text-brand-600 uppercase tracking-widest text-sm">03. Impact Solution</p>
                            <p>{data.solution}</p>
                        </div>
                     </div>
                  </div>

                  {data.sections.map((section, i) => (
                    <div key={i} className="space-y-16">
                       <h3 className="text-4xl font-bold tracking-tight">{section.title}</h3>
                       <p className="text-xl text-text-muted leading-relaxed font-medium">
                          {section.content}
                       </p>
                       {section.image && (
                         <div className="rounded-[48px] overflow-hidden border-2 border-border-main shadow-2xl transition-transform hover:scale-[1.01] duration-700">
                            <img src={section.image} alt={section.title} className="w-full h-auto" referrerPolicy="no-referrer" />
                         </div>
                       )}
                    </div>
                  ))}

                  <div className="p-16 md:p-20 bg-brand-600 text-white rounded-[64px] space-y-12 relative overflow-hidden shadow-[0_48px_80px_-16px_rgba(124,58,237,0.3)]">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] pointer-events-none" />
                     <h3 className="text-4xl font-bold tracking-tighter">Strategic Reflection</h3>
                     <blockquote className="text-2xl md:text-3xl font-heading font-medium leading-relaxed italic opacity-90">
                        "{data.reflection}"
                     </blockquote>
                     <div className="flex items-center gap-6 pt-6">
                        <div className="w-16 h-16 rounded-24 overflow-hidden bg-white/20 border-2 border-white/20">
                           <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" alt="Shaif" />
                        </div>
                        <div>
                           <p className="font-bold text-xl">Shaif Alam</p>
                           <p className="text-technical font-bold uppercase tracking-widest opacity-60 text-[10px]">Lead Product Strategist</p>
                        </div>
                     </div>
                  </div>

                  <div className="pt-24 border-t-2 border-border-main flex flex-col md:flex-row items-center justify-between gap-10">
                     <Link to="/projects" className="flex items-center gap-4 text-xl font-bold hover:text-brand-600 transition-all group">
                        <ArrowLeft size={24} className="group-hover:-translate-x-2 transition-transform" /> System Pipeline
                     </Link>
                     <div className="flex gap-4">
                        <Button variant="secondary" className="rounded-full h-14 border-2 px-8">
                            Export PDF
                        </Button>
                        <Button asChild className="rounded-full h-14 px-8">
                            <Link to="/projects">Next Study <ChevronRight size={20} className="ml-2" /></Link>
                        </Button>
                     </div>
                  </div>
               </div>
            </div>
         </Container>
      </Section>
    </div>
  );
};
