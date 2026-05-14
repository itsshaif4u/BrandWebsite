import React from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Figma, Github, MapPin, Send } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { Container, Section } from '@/src/components/ui/Layout';

export const Contact = () => {
  return (
    <div className="pt-24 lg:pt-32">
      <Section padding="lg">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
            <div>
              <p className="text-technical text-brand-600 font-extrabold mb-6 uppercase tracking-widest leading-none">Inquiry Pipeline</p>
              <h1 className="text-hero mb-10 leading-tight">Ready to architect your next product?</h1>
              <p className="text-xl text-text-muted mb-12 max-w-lg leading-relaxed font-medium">
                Whether you have a specific roadmap in mind or just want to discuss product strategy, my bandwidth is open for impactful collaborations.
              </p>

              <div className="space-y-10">
                <div className="flex items-center gap-8">
                  <div className="w-16 h-16 bg-brand-600/10 rounded-24 flex items-center justify-center text-brand-600 border-2 border-brand-600/5">
                    <Mail size={28} />
                  </div>
                  <div>
                    <p className="text-technical font-extrabold uppercase tracking-widest opacity-60 text-[10px] mb-2">Direct Channel</p>
                    <a href="mailto:itsshaif4u@gmail.com" className="text-2xl font-bold hover:text-brand-600 transition-colors tracking-tight">itsshaif4u@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="w-16 h-16 bg-brand-600/10 rounded-24 flex items-center justify-center text-brand-600 border-2 border-brand-600/5">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <p className="text-technical font-extrabold uppercase tracking-widest opacity-60 text-[10px] mb-2">Operational Hub</p>
                    <p className="text-2xl font-bold tracking-tight">New Delhi, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-20 flex gap-6">
                 {[
                   { icon: <Linkedin size={24} />, url: 'https://linkedin.com/in/shaifalam' },
                   { icon: <Figma size={24} />, url: 'https://behance.net/Shaifalam' },
                   { icon: <Github size={24} />, url: 'https://github.com/itsshaif4u' },
                 ].map((social, i) => (
                    <a
                      key={i}
                      href={social.url}
                      className="w-14 h-14 rounded-24 border-2 border-border-main flex items-center justify-center hover:bg-brand-600 hover:text-white hover:border-brand-600 transition-all duration-500 shadow-sm hover:shadow-glow hover:-translate-y-2"
                    >
                      {social.icon}
                    </a>
                 ))}
              </div>
            </div>

            <div className="bg-surface p-10 md:p-14 rounded-[48px] border-2 border-border-main shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-600/5 blur-[60px] pointer-events-none" />
               <form className="space-y-8 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                       <label className="text-technical font-extrabold uppercase tracking-widest opacity-60 ml-4 text-[10px]">Your Index</label>
                       <input 
                         type="text" 
                         placeholder="Name / Entity"
                         className="w-full bg-bg-subtle border-2 border-border-main rounded-24 px-8 py-5 outline-none focus:border-brand-600 transition-all font-bold placeholder:text-text-muted/40"
                       />
                    </div>
                    <div className="space-y-3">
                       <label className="text-technical font-extrabold uppercase tracking-widest opacity-60 ml-4 text-[10px]">Contact Sync</label>
                       <input 
                         type="email" 
                         placeholder="email@example.com"
                         className="w-full bg-bg-subtle border-2 border-border-main rounded-24 px-8 py-5 outline-none focus:border-brand-600 transition-all font-bold placeholder:text-text-muted/40"
                       />
                    </div>
                  </div>
                  <div className="space-y-3">
                     <label className="text-technical font-extrabold uppercase tracking-widest opacity-60 ml-4 text-[10px]">Study Subject</label>
                     <input 
                       type="text" 
                       placeholder="Collaboration / Project Scope"
                       className="w-full bg-bg-subtle border-2 border-border-main rounded-24 px-8 py-5 outline-none focus:border-brand-600 transition-all font-bold placeholder:text-text-muted/40"
                     />
                  </div>
                  <div className="space-y-3">
                     <label className="text-technical font-extrabold uppercase tracking-widest opacity-60 ml-4 text-[10px]">Transmission Details</label>
                     <textarea 
                       rows={5}
                       placeholder="Define your vision or problem statement..."
                       className="w-full bg-bg-subtle border-2 border-border-main rounded-24 px-8 py-5 outline-none focus:border-brand-600 transition-all font-bold placeholder:text-text-muted/40 resize-none"
                     ></textarea>
                  </div>
                  
                  <Button size="lg" className="w-full h-18 rounded-24 text-xl font-bold shadow-lg hover:shadow-glow group">
                    Initialize Transmission <Send className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                  </Button>
               </form>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
};
