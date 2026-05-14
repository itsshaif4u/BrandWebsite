import React, { useState } from 'react';
import { Container, Section } from '@/src/components/ui/Layout';
import { ProjectCard } from '@/src/components/ProjectCard';

const projects = [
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
    description: 'A comprehensive heuristic evaluation and strategic roadmap for a B2B SaaS, resulting in measurable churn reduction.',
    category: 'Strategy',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    slug: 'ux-audit',
    metric: '22% Retention Lift',
    tags: ['Ops', 'Audit'],
    readTime: '5 min read'
  },
  {
      title: 'Health Hub',
      description: 'Telemedicine architecture designed for low-bandwidth environments, bridging the healthcare gap for rural patients.',
      category: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200',
      slug: 'health-hub',
      metric: '4.8 App Rating',
      tags: ['Health', 'Social'],
      readTime: '7 min read'
  }
];

const categories = ['All', 'Dashboards', 'Platforms', 'Strategy', 'Healthcare'];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory || p.tags.includes(activeCategory));

  return (
    <div className="pt-24 lg:pt-32">
      <Section padding="lg">
        <Container>
          <div className="mb-20 md:mb-24">
            <p className="text-technical text-brand-600 font-extrabold mb-6">Product Ecosystem</p>
            <h1 className="text-hero mb-12">Building product systems, <br /> not just interfaces.</h1>
            
            <div className="flex flex-wrap gap-3 mt-12">
               {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-8 py-3 rounded-full border-2 text-sm font-bold transition-all ${
                      activeCategory === cat 
                      ? 'bg-brand-600 border-brand-600 text-white shadow-glow translate-y-[-2px]' 
                      : 'border-border-main text-text-muted hover:bg-bg-subtle hover:text-text-main'
                    }`}
                  >
                    {cat}
                  </button>
               ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
            {filteredProjects.map((project) => (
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
    </div>
  );
};
