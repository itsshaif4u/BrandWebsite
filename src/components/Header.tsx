import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTheme } from '@/src/context/ThemeContext';
import { Button } from './ui/Button';
import { Container } from './ui/Layout';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Process', path: '/process' },
  { name: 'Resume', path: '/resume' },
  { name: 'Contact', path: '/contact' },
];

export const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-bg-base/80 backdrop-blur-xl border-b border-border-main py-3 md:py-4'
          : 'bg-transparent py-6 md:py-8'
      )}
    >
      <Container className="flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group relative">
          <div className="w-10 h-10 md:w-11 md:h-11 bg-brand-600 rounded-12 flex items-center justify-center text-white relative overflow-hidden group-hover:rotate-12 transition-all duration-500 shadow-lg">
             <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,white_25%,white_50%,transparent_50%,transparent_75%,white_75%)] bg-[length:4px_4px] opacity-20" />
             <span className="font-heading font-extrabold text-xl md:text-2xl relative z-10">S</span>
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-heading font-extrabold text-lg md:text-xl tracking-tighter leading-none mb-0.5">
              Shaif <span className="text-brand-600">Alam</span>
            </span>
            <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-text-muted opacity-60">System Designer</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-surface/50 backdrop-blur-md border border-border-main/50 p-1 rounded-full shadow-sm">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={cn(
                  'relative px-5 py-2.5 rounded-full text-[10px] font-extrabold uppercase tracking-[0.15em] transition-colors duration-300',
                  isActive ? 'text-brand-600' : 'text-text-muted hover:text-text-main'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-brand-600/10 rounded-full"
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </NavLink>
            );
          })}
          <div className="w-px h-6 bg-border-main mx-2 opacity-50" />
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full w-9 h-9 hover:bg-bg-subtle transition-transform active:scale-95"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </Button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full w-10 h-10"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            className="w-10 h-10"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>
      </Container>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="fixed inset-0 top-0 left-0 right-0 bottom-0 bg-bg-base/95 backdrop-blur-2xl md:hidden z-[-1] flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      cn(
                        'text-5xl md:text-6xl font-heading font-extrabold transition-all tracking-tighter block',
                        isActive
                          ? 'text-brand-600'
                          : 'text-text-muted hover:text-text-main'
                      )
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
            </div>
            
            <div className="absolute bottom-12 left-8 right-8 pt-12 border-t border-border-main/50">
               <p className="text-technical mb-4">Connection Channels</p>
               <div className="flex gap-4">
                  <span className="text-lg font-bold">LinkedIn</span>
                  <span className="text-lg font-bold">Figma</span>
                  <span className="text-lg font-bold">GitHub</span>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
