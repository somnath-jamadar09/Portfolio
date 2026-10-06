import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Menu, X, Terminal, Sparkles } from 'lucide-react';

const Navbar = ({ onOpenTerminal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) setScrollProgress((window.scrollY / totalScroll) * 100);

      const sections = ['hero', 'about', 'projects', 'architecture', 'skills', 'experience', 'achievements', 'contact'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 200 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
      else if (window.scrollY < 100) setActiveSection('hero');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Architecture', href: '#architecture', id: 'architecture' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Scroll progress bar with animated gradient */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-slate-100 z-50 pointer-events-none">
        <div
          className="h-full transition-all duration-150 rounded-r-full shadow-sm shadow-blue-500/50"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #2563EB, #4F46E5, #7C3AED)'
          }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_rgba(15,23,42,0.06)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-16 flex items-center justify-between gap-3 sm:gap-4">

          {/* Brand */}
          <a href="#" className="flex items-center gap-3 shrink-0 group select-none focus:outline-none">
            <motion.div 
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.08 }}
              transition={{ duration: 0.4 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs shadow-md shadow-blue-500/15 border border-blue-200 bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white"
            >
              SJ
            </motion.div>
            <div className="flex flex-col">
              <span className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition-colors leading-tight tracking-tight">
                Somnath Jamadar
              </span>
              <span className="text-[10px] text-slate-500 font-mono leading-tight flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Backend & Full-Stack SDE
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/70 p-1 rounded-xl border border-slate-200/60 shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'text-blue-600'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 rounded-lg bg-white shadow-xs border border-slate-200/80"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Interactive Terminal Trigger Button */}
            {onOpenTerminal && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onOpenTerminal}
                className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono font-medium text-slate-700 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 transition-all shadow-2xs"
                title="Launch Interactive Terminal (Press ~)"
              >
                <Terminal className="w-3.5 h-3.5 text-blue-600" />
                <span>CLI</span>
                <span className="text-[9px] px-1 py-0.2 bg-white rounded border border-slate-200 text-slate-400">~</span>
              </motion.button>
            )}

            <a
              href="https://github.com/somnath-jamadar09"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200/60 transition-all shadow-2xs hover:scale-105"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/somnath-jamadar"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 border border-slate-200/60 transition-all shadow-2xs hover:scale-105"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="h-9 flex items-center gap-1.5 px-3.5 sm:px-4 rounded-xl text-xs sm:text-sm font-semibold text-white transition-all shadow-md shadow-blue-500/20"
              style={{ background: 'linear-gradient(135deg, #2563EB, #4F46E5)' }}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Hire Me</span>
            </motion.a>

            {/* Mobile / Tablet hamburger button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-xl text-slate-600 hover:text-slate-900 bg-slate-100 border border-slate-200 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-slate-200 px-4 sm:px-6 pt-3 pb-5 space-y-1.5 overflow-hidden shadow-xl"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-blue-50 text-blue-600 border border-blue-200 font-semibold'
                        : 'text-slate-700 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}

              {onOpenTerminal && (
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenTerminal(); }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-mono border border-slate-200 mt-2"
                >
                  <Terminal className="w-4 h-4 text-blue-600" />
                  Launch Interactive CLI
                </button>
              )}

              <div className="flex gap-2 pt-3 border-t border-slate-200">
                <a
                  href="https://github.com/somnath-jamadar09"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium border border-slate-200 hover:bg-slate-200 transition-colors"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/somnath-jamadar"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200 hover:bg-blue-100 transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navbar;
