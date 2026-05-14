import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Figma, MessageCircle } from 'lucide-react';
import { Container } from './ui/Layout';

const socialLinks = [
  { name: 'LinkedIn', icon: <Linkedin size={18} />, url: 'https://linkedin.com/in/shaifalam' },
  { name: 'Figma', icon: <Figma size={18} />, url: 'https://figma.com/@shaif' },
  { name: 'GitHub', icon: <Github size={18} />, url: 'https://github.com/itsshaif4u' },
];

export const Footer = () => {
  return (
    <footer className="bg-bg-subtle py-24 md:py-32 border-t border-border-main relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-600/5 blur-[120px] pointer-events-none" />
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-8 group w-fit">
              <div className="w-12 h-12 bg-brand-600 rounded-16 flex items-center justify-center text-white font-heading font-extrabold text-2xl group-hover:rotate-6 transition-all duration-500 shadow-md">
                S
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tighter">
                Shaif <span className="text-brand-600">Alam</span>
              </span>
            </Link>
            <p className="text-text-muted max-w-sm mb-12 leading-relaxed text-lg font-medium">
              Architecting resilient digital systems through evidence-based design and product-driven leadership. Currently impacting from New Delhi.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-12 border-2 border-border-main flex items-center justify-center text-text-muted hover:bg-surface hover:text-brand-600 hover:border-brand-600 shadow-sm transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Ecosystem</h4>
            <ul className="flex flex-col gap-5 text-text-muted font-medium">
              <li><Link to="/about" className="hover:text-brand-600 hover:translate-x-1 transition-all inline-block">Design Philosophy</Link></li>
              <li><Link to="/projects" className="hover:text-brand-600 hover:translate-x-1 transition-all inline-block">Case Studies</Link></li>
              <li><Link to="/process" className="hover:text-brand-600 hover:translate-x-1 transition-all inline-block">Methodology</Link></li>
              <li><Link to="/resume" className="hover:text-brand-600 hover:translate-x-1 transition-all inline-block">Competencies</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Connect</h4>
            <ul className="flex flex-col gap-5 text-text-muted font-medium">
              <li className="flex items-start gap-3">
                <MessageCircle size={22} className="text-brand-600 shrink-0 mt-0.5" />
                <a href="mailto:itsshaif4u@gmail.com" className="hover:text-brand-600 transition-colors break-all leading-snug">itsshaif4u@gmail.com</a>
              </li>
              <li className="pt-2">Available for strategic impact & creative leadership.</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-border-main flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-text-muted font-mono font-bold tracking-tight">
          <p className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-600 animate-pulse" />
            © {new Date().getFullYear()} Shaif Alam. Engineered for impact.
          </p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-brand-600">Privacy Protocols</Link>
            <Link to="/terms" className="hover:text-brand-600">Governance</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
