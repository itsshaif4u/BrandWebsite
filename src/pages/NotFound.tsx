import React from 'react';
import { Link } from 'react-router-dom';
import { Home as HomeIcon, MoveLeft } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Container, Section } from '@/src/components/ui/Layout';

export const NotFound = () => {
  return (
    <div className="pt-24 lg:pt-32">
      <Section padding="lg" className="min-h-[70vh] flex items-center">
        <Container>
          <div className="max-w-2xl mx-auto text-center p-12 md:p-20 bg-surface rounded-48 border-2 border-border-main shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 blur-[60px] pointer-events-none" />
            
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-red-500/10 text-red-500 text-technical font-extrabold mb-10 border border-red-500/20">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              SYSTEM ERROR: 404
            </div>
            
            <h1 className="text-hero mb-8 leading-tight">Data path <br /> not found.</h1>
            <p className="text-xl text-text-muted mb-12 leading-relaxed font-medium">
               The directory you're attempting to access doesn't exist in our current product roadmap. Let's redirect you to a safe zone.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-6">
               <Button size="lg" asChild className="h-16 px-10 rounded-24 shadow-lg group-hover:shadow-glow">
                  <Link to="/">
                     <HomeIcon className="mr-3" size={20} /> Back to Hub
                  </Link>
               </Button>
               <Button variant="secondary" size="lg" onClick={() => window.history.back()} className="h-16 px-10 rounded-24 border-2">
                  <MoveLeft className="mr-3" size={20} /> Previous View
               </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
};
