import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeProvider } from '@/src/context/ThemeContext';
import { Header } from '@/src/components/Header';
import { Footer } from '@/src/components/Footer';

import { Home } from '@/src/pages/Home';
import { About } from '@/src/pages/About';
import { Projects } from '@/src/pages/Projects';
import { Process } from '@/src/pages/Process';
import { Resume } from '@/src/pages/Resume';
import { Contact } from '@/src/pages/Contact';
import { CaseStudy } from '@/src/pages/CaseStudy';
import { NotFound } from '@/src/pages/NotFound';

const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/process" element={<Process />} />
                <Route path="/resume" element={<Resume />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/projects/:slug" element={<CaseStudy />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </PageTransition>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}
