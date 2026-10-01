import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Linkedin, Mail, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) setScrollProgress((window.scrollY / totalScroll) * 100);

      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'achievements', 'contact'];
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
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-transparent z-50 pointer-events-none">
        <div
          className="h-full transition-all duration-150"
          style={{
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #3B82F6, #8B5CF6)'
          }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-400 ${
          isScrolled
            ? 'bg-[#050D1A]/90 backdrop-blur-2xl border-b border-blue-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full h-16 flex items-center justify-between gap-4">

          {/* Brand */}
          <a href="#" className="flex items-center gap-3 shrink-0 group select-none focus:outline-none">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center font-mono font-bold text-xs border border-blue-500/30 bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20 group-hover:border-blue-400/50 transition-all">
              SJ
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm text-white leading-tight tracking-tight">Somnath Jamadar</span>
              <span className="text-[10px] text-slate-500 font-mono leading-tight">Software Engineer</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBg"
                      className="absolute inset-0 rounded-lg bg-white/8 border border-white/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <a
              href="https://github.com/somnath-jamadar09"
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/8 border border-transparent hover:border-white/10 transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/somnath-jamadar"
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/8 border border-transparent hover:border-white/10 transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="h-9 flex items-center gap-2 px-4 rounded-lg text-sm font-semibold text-white transition-all ml-1"
              style={{ background: 'linear-gradient(135deg, #3B82F6, #6D28D9)' }}
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Hire Me</span>
            </a>

            {/* Mobile hamburger (tablet) */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-white/8 border border-white/8 ml-1"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

          {/* Mobile only */}
          <div className="flex items-center gap-2 md:hidden">
            <a href="#contact" className="h-8 flex items-center px-3 rounded-lg text-xs font-semibold text-white" style={{ background: 'linear-gradient(135deg, #3B82F6, #6D28D9)' }}>
              Hire Me
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 border border-white/8"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden bg-[#050D1A]/98 backdrop-blur-2xl border-b border-blue-500/10 px-5 pt-3 pb-5 space-y-1 overflow-hidden"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-white/8 text-white border border-white/10'
                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
              <div className="flex gap-2 pt-2 border-t border-white/6">
                <a href="https://github.com/somnath-jamadar09" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/5 text-slate-300 text-xs font-medium border border-white/8">
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/somnath-jamadar" target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-white/5 text-slate-300 text-xs font-medium border border-white/8">
                  <Linkedin className="w-3.5 h-3.5" /> LinkedIn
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
