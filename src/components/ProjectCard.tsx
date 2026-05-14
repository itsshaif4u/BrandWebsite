import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { Button } from './ui/Button';

interface ProjectCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  slug: string;
  metric?: string;
  tags?: string[];
  readTime?: string;
  key?: string | number;
}

export const ProjectCard = ({
  title,
  description,
  category,
  image,
  slug,
  metric,
  tags,
  readTime,
}: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="group relative bg-surface rounded-32 overflow-hidden border border-border-main shadow-card hover:shadow-card-hover"
    >
      {/* Image Container - Using 3:2 for a more balanced height */}
      <Link to={`/projects/${slug}`} className="block aspect-[3/2] overflow-hidden bg-bg-subtle relative group/img">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover/img:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-base/40 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-500" />
        
        {/* Category Overlay - Simplified positioning */}
        <div className="absolute top-4 left-4">
          <span className="text-[9px] uppercase font-mono font-extrabold tracking-widest text-white px-3 py-1 bg-brand-600 rounded-8 shadow-lg backdrop-blur-md">
            {category}
          </span>
        </div>
      </Link>

      {/* Content */}
      <div className="p-8">
        <div className="flex justify-between items-center mb-6">
          <div className="flex flex-wrap gap-1.5">
            {tags?.slice(0, 2).map(tag => (
              <span key={tag} className="text-[9px] uppercase font-mono font-bold text-text-muted px-2 py-0.5 bg-bg-subtle/50 rounded-4 border border-border-main/50">
                {tag}
              </span>
            ))}
          </div>
          {readTime && (
            <span className="flex items-center gap-1.5 text-text-muted text-[10px] uppercase font-mono font-bold opacity-30">
              <Clock size={10} className="text-brand-600" /> {readTime}
            </span>
          )}
        </div>

        <Link to={`/projects/${slug}`} className="block group/title mb-3">
          <h3 className="text-xl md:text-2xl font-heading font-bold group-hover/title:text-brand-600 transition-colors leading-tight tracking-tight">
            {title}
          </h3>
        </Link>
        <p className="text-text-muted mb-8 line-clamp-2 leading-relaxed text-sm md:text-base font-medium opacity-70">
          {description}
        </p>

        {metric && (
          <div className="mb-8 p-4 bg-bg-subtle rounded-12 border border-border-main/40 flex items-center justify-between group/metric">
            <span className="text-[9px] uppercase font-mono font-extrabold opacity-30">Metric</span>
            <span className="text-base text-brand-600 font-bold tracking-tight">{metric}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-6 border-t border-border-main/50">
          <Button asChild variant="link" className="p-0 h-auto gap-2 group-hover:gap-3 transition-all text-sm font-extrabold text-brand-600 uppercase tracking-widest">
            <Link to={`/projects/${slug}`}>
              Explore <ArrowRight size={14} />
            </Link>
          </Button>
          <div className="flex gap-2">
             <button className="w-8 h-8 rounded-full border border-border-main/60 flex items-center justify-center text-text-muted hover:bg-bg-subtle hover:border-brand-600 hover:text-brand-600 transition-all duration-300">
                <ExternalLink size={12} />
             </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
