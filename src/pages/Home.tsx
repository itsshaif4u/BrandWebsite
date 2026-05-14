import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Download, Users, Zap, Layout as LayoutIcon, BarChart3, Database, Globe } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Container, Section } from '@/src/components/ui/Layout';
import { ProjectCard } from '@/src/components/ProjectCard';

const stats = [
  { label: 'Years Experience', value: '05+' },
  { label: 'Projects Completed', value: '40+' },
  { label: 'Client Satisfaction', value: '100%' },
  { label: 'Design Systems', value: '12' },
];

const featuredProjects = [
  {
    title: 'Finance Pulse',
    description: 'A comprehensive fintech dashboard designed to simplify multi-account management and real-time financial tracking.',
    category: 'Dashboards',
    image: 'https://images.unsplash.com/photo-1611974717525-587aa2d59ac5?auto=format&fit=crop&q=80&w=1200',
    slug: 'finance-pulse',
    metric: '+35% Efficiency',
    tags: ['Fintech', 'System'],
    readTime: '6 min read'
  },
  {
    title: 'NikahKaro',
    description: 'A trust-first matchmaking platform focused on privacy, cultural nuances, and family-friendly user interaction patterns.',
    category: 'Platforms',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?auto=format&fit=crop&q=80&w=1200',
    slug: 'nikahkaro',
    metric: '92% Trust Rating',
    tags: ['Product', 'Mobile'],
    readTime: '8 min read'
  },
  {
    title: 'UX Strategy & Audit',
    description: 'In-depth UX audit and optimization strategy for a growing B2B platform to reduce churn and improve onboarding clarity.',
    category: 'Strategy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    slug: 'ux-audit',
    metric: '22% Retention Lift',
    tags: ['Ops', 'Audit'],
    readTime: '5 min read'
  }
];

export const Home = () => {
  return (
    <div className="pt-24 lg:pt-32">
      {/* Hero Section */}
      <div className="relative min-h-[90vh] flex items-center pt-32 pb-20 overflow-hidden">
        {/* Dynamic Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,var(--color-brand-600),transparent_50%)] opacity-[0.03] dark:opacity-[0.05]" />
        <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.07] pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(var(--color-brand-600) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
        />
        
        <Container className="relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
            <div className="lg:col-span-12 xl:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-600/5 border border-brand-600/10 text-brand-600 text-technical font-extrabold mb-8">
                  <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" />
                  Available for strategic impact studies
                </div>
                
                <h1 className="text-hero mb-10 text-center lg:text-left">
                  Resilient <br />
                  <span className="text-brand-600 italic">Systems</span> <br />
                  UX Design.
                </h1>
                
                <p className="text-2xl md:text-3xl text-text-muted font-medium max-w-2xl mb-12 leading-tight text-center lg:text-left mx-auto lg:mx-0">
                  Architecting digital products through <span className="text-text-main font-bold">evidence-based</span> strategy and systematic creative leadership.
                </p>
                
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6">
                  <Button size="lg" asChild className="h-16 px-10 rounded-24 shadow-glow hover:scale-105 transition-all text-lg font-extrabold">
                    <Link to="/projects">
                      View Systems <ArrowRight className="ml-3 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Button>
                  <div className="flex -space-x-4 items-center pl-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-12 h-12 rounded-full border-4 border-bg-base bg-bg-subtle overflow-hidden shadow-sm">
                        <img src={`https://i.pravatar.cc/100?u=${i+10}`} alt="Collaborator" />
                      </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-4 border-bg-base bg-brand-600 flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
                      +12
                    </div>
                  </div>
                  <p className="text-sm font-mono font-extrabold opacity-40 uppercase tracking-widest hidden sm:block">Trusted by Global Teams</p>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:col-span-12 xl:col-span-5 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-square max-w-xl mx-auto"
              >
                {/* Central Visual Hub */}
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-600/20 to-transparent blur-[120px] rounded-full scale-150 pointer-events-none" />
                
                <div className="relative w-full h-full bg-surface rounded-[64px] border-2 border-border-main shadow-2xl overflow-hidden group">
                  <img 
                    src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=1200" 
                    alt="System Architecture" 
                    className="w-full h-full object-cover grayscale opacity-40 transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-110 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-base/80 via-transparent to-transparent" />
                  
                  {/* Floating Elements - Tactile Refinement */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 left-10 p-5 bg-surface/90 backdrop-blur-md rounded-24 shadow-card border border-border-main z-20 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 bg-brand-600/10 rounded-12 flex items-center justify-center text-brand-600">
                      <Zap size={20} />
                    </div>
                    <div>
                      <p className="text-technical text-[9px] opacity-40 mb-1">Impact</p>
                      <p className="font-bold text-base leading-none tracking-tight">Scalable UI</p>
                    </div>
                  </motion.div>
  
                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-10 right-10 p-5 bg-surface/90 backdrop-blur-md rounded-24 shadow-card border border-border-main z-20 flex items-center gap-4"
                  >
                    <div className="w-10 h-10 bg-green-500/10 rounded-12 flex items-center justify-center text-green-500">
                       <LayoutIcon size={20} />
                    </div>
                    <div>
                      <p className="text-technical text-[9px] opacity-40 mb-1">Human</p>
                      <p className="font-bold text-base leading-none tracking-tight">User Centric</p>
                    </div>
                  </motion.div>

                  {/* Grid Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                     <div className="w-px h-full bg-border-main" />
                     <div className="h-px w-full bg-border-main" />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </Container>
      </div>

      {/* Trust / Stats Strip */}
      <div className="bg-bg-subtle border-y border-border-main py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {stats.map((stat, i) => (
              <div key={i} className="text-center group">
                <p className="text-5xl md:text-6xl font-bold mb-3 text-brand-600 group-hover:scale-110 transition-transform cursor-default">{stat.value}</p>
                <p className="text-technical font-bold text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Featured Projects */}
      <Section id="work" padding="xl">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20 md:mb-24">
            <div className="max-w-xl">
              <p className="text-technical text-brand-600 font-extrabold mb-6">Selected Works</p>
              <h2 className="text-h1 leading-tight">Crafting experiences that move the needle.</h2>
            </div>
            <Button variant="secondary" asChild className="h-14 rounded-20 border-2">
              <Link to="/projects">
                View Digital Portfolio <ArrowRight className="ml-3" size={20} />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {featuredProjects.map((project) => (
              <ProjectCard 
                key={project.slug}
                title={project.title}
                description={project.description}
                category={project.category}
                image={project.image}
                slug={project.slug}
                metric={project.metric}
                tags={project.tags}
                readTime={project.readTime}
              />
            ))}
          </div>
        </Container>
      </Section>

      {/* Skill Map / Process Snapshot */}
      <Section className="bg-bg-subtle" padding="xl">
        <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center">
                <div>
                   <p className="text-technical text-brand-600 font-extrabold mb-6">Expertise Stack</p>
                   <h2 className="text-h2 mb-12 leading-tight">Bridging the gap between complex logic and human intuition.</h2>
                   
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      {[
                        { icon: <BarChart3 size={24} className="text-blue-500" />, title: 'Analytics UX', desc: 'Transforming complexity into visual clarity.' },
                        { icon: <Zap size={24} className="text-yellow-500" />, title: 'Design Systems', desc: 'Building libraries for exponential scale.' },
                        { icon: <Database size={24} className="text-purple-500" />, title: 'Product Audit', desc: 'Evidence-based friction diagnosis.' },
                        { icon: <Globe size={24} className="text-green-500" />, title: 'Digital Strategy', desc: 'Positioning products for market success.' },
                      ].map((skill, i) => (
                        <div key={i} className="p-8 bg-surface rounded-32 border border-border-main hover:shadow-card transition-all cursor-default">
                           <div className="mb-6 w-12 h-12 rounded-12 bg-bg-subtle flex items-center justify-center">{skill.icon}</div>
                           <h4 className="text-lg font-bold mb-3 uppercase tracking-tight">{skill.title}</h4>
                           <p className="text-text-muted text-base leading-relaxed font-medium">{skill.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
  
                  <div className="p-10 md:p-14 bg-surface text-text-main rounded-48 border border-border-main shadow-card relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-12 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity dark:opacity-[0.08]">
                          <Users size={320} />
                      </div>
                      <div className="relative z-10">
                          <p className="text-technical text-brand-600 font-extrabold mb-10">Design Philosophy</p>
                          <blockquote className="text-3xl md:text-4xl font-heading font-medium leading-[1.1] mb-12 tracking-tight">
                              "Design is not just what it <span className="italic text-brand-600">looks like</span>. Design is how it <span className="font-bold underline decoration-brand-600/30 underline-offset-8">actually works</span> for the user."
                          </blockquote>
                          <div className="flex items-center gap-6">
                              <div className="w-16 h-16 rounded-16 overflow-hidden bg-brand-600 border border-bg-base/20 shadow-lg">
                                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" alt="Shaif Alam" className="w-full h-full object-cover" />
                              </div>
                              <div>
                                  <p className="font-bold text-xl leading-tight">Shaif Alam</p>
                                  <p className="text-technical text-[10px] text-brand-600 font-bold opacity-100">Product Mindset First</p>
                              </div>
                          </div>
                      </div>
                  </div>
            </div>
        </Container>
      </Section>

      {/* Final Conversion CTA */}
      <Section padding="xl">
         <Container>
            <div className="p-16 md:p-32 bg-brand-600 text-white rounded-[64px] text-center relative overflow-hidden shadow-glow">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] pointer-events-none" />
                
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative z-10"
                >
                    <h2 className="text-hero mb-10 leading-tight">Let's build <br /> something resilient.</h2>
                    <p className="text-xl md:text-3xl text-white/80 mb-16 max-w-2xl mx-auto leading-relaxed font-medium">
                        Ready to elevate your product experience with data-informed design systems?
                    </p>
                    <div className="flex flex-wrap justify-center gap-8">
                        <Button size="xl" className="bg-white text-brand-600 hover:bg-neutral-100 h-20 px-14 text-xl shadow-2xl font-extrabold rounded-24">
                             Start a Conversation
                        </Button>
                        <Button variant="ghost" size="xl" asChild className="text-white border-2 border-white/20 hover:bg-white/10 h-20 px-14 text-xl font-extrabold rounded-24">
                             <Link to="/resume">View Competencies</Link>
                        </Button>
                    </div>
                </motion.div>
            </div>
         </Container>
      </Section>
    </div>
  );
};
