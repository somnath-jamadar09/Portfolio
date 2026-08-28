import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  MessageSquare, 
  Github, 
  Linkedin, 
  Menu, 
  X, 
  Mail, 
  Copy, 
  Check, 
  ArrowUpRight,
  Phone
} from 'lucide-react';

const Navbar = ({ onOpenTerminal, onOpenMessages, messageCount = 0 }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [hoveredNav, setHoveredNav] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Scroll progress percentage
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Active section spy
      const sections = ['hero', 'about', 'projects', 'skills', 'experience', 'achievements', 'contact'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 220 && rect.bottom >= 180;
        }
        return false;
      });
      if (current) setActiveSection(current);
      else if (window.scrollY < 150) setActiveSection('hero');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyEmailToClipboard = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText('jamadarsomnath0930@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills & Stack', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-transparent z-50 pointer-events-none">
        <motion.div 
          className="h-full bg-white"
          style={{ width: `${scrollProgress}%` }}
          transition={{ ease: 'easeOut', duration: 0.1 }}
        />
      </div>

      <header 
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-white/8 shadow-[0_4px_24px_rgba(0,0,0,0.5)]' 
            : 'bg-[#0A0A0A]/60 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-16 sm:h-18 flex items-center justify-between gap-3 sm:gap-4">
          
          {/* Brand Logo & Title */}
          <motion.a 
            href="#" 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center gap-3 shrink-0 group focus:outline-none select-none"
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white p-[1.5px] shadow-xs group-hover:shadow-md group-hover:shadow-white/10 transition-all duration-300 flex items-center justify-center">
              <div className="w-full h-full bg-[#0A0A0A] border border-white/15 rounded-[10px] flex items-center justify-center font-mono font-bold text-xs text-white group-hover:text-emerald-400 transition-colors">
                &lt;SJ/&gt;
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#0A0A0A]" />
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-white group-hover:text-white/90 transition-colors leading-tight">
                  Somnath<span className="text-white/40">.</span>J
                </span>
                
                {/* Status Pill */}
                <div className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/8 text-white/80 border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1" />
                  Available
                </div>
              </div>
              <p className="text-[10px] sm:text-[11px] text-white/40 font-mono tracking-wide font-medium leading-tight hidden xs:block">
                Software Engineer • Java & Full-Stack
              </p>
            </div>
          </motion.a>

          {/* Desktop Navigation Links */}
          <nav 
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden xl:flex items-center gap-1 bg-white/5 p-1.5 rounded-full border border-white/8 backdrop-blur-md shadow-inner relative"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              const isHovered = hoveredNav === link.id;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredNav(link.id)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-colors duration-200 z-10 ${
                    isActive
                      ? 'text-[#0A0A0A]'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {/* Active Background Capsule Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-white rounded-full shadow-sm"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Hover Pill when not active */}
                  {!isActive && isHovered && (
                    <motion.div
                      layoutId="hoverNavPill"
                      className="absolute inset-0 bg-white/10 rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-1">
                    {link.name}
                    {link.id === 'skills' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    )}
                  </span>
                </a>
              );
            })}
          </nav>

          {/* Desktop & Tablet Actions */}
          <div className="hidden md:flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Quick Copy Email */}
            <button
              onClick={copyEmailToClipboard}
              className="relative h-9 w-9 flex items-center justify-center rounded-xl bg-white/6 hover:bg-white/12 text-white border border-white/8 hover:border-white/20 shadow-2xs hover:shadow-xs transition-all active:scale-95 group"
              title="Copy Email: jamadarsomnath0930@gmail.com"
            >
              {copiedEmail ? (
                <Check className="w-4 h-4 text-emerald-400 animate-bounce" />
              ) : (
                <Mail className="w-4 h-4 text-white/70 group-hover:text-white group-hover:scale-110 transition-all" />
              )}
              
              <AnimatePresence>
                {copiedEmail && (
                  <motion.div 
                    initial={{ opacity: 0, y: 8, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.9 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-2.5 py-1 bg-white text-[#0A0A0A] text-[10px] font-mono font-medium rounded-lg shadow-xl whitespace-nowrap z-50 pointer-events-none flex items-center gap-1"
                  >
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Email Copied!</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>

            {/* Interactive Terminal Button */}
            <button
              onClick={onOpenTerminal}
              className="h-9 flex items-center gap-1.5 px-3 rounded-xl bg-white/6 hover:bg-white/12 text-xs font-mono text-white/70 hover:text-white border border-white/8 hover:border-white/20 shadow-2xs hover:shadow-xs transition-all active:scale-95 group"
              title="Open Interactive CLI Terminal (~)"
            >
              <Terminal className="w-3.5 h-3.5 group-hover:rotate-6 transition-transform" />
              <span className="font-semibold hidden lg:inline">CLI</span>
              <kbd className="text-[10px] bg-white/8 group-hover:bg-white/14 text-white/50 group-hover:text-white/70 px-1 py-0.2 rounded border border-white/10 font-mono transition-colors">~</kbd>
            </button>

            {/* Messages Hub Button */}
            <button
              onClick={onOpenMessages}
              className="relative h-9 w-9 flex items-center justify-center rounded-xl bg-white/6 hover:bg-white/12 text-white/70 hover:text-white border border-white/8 hover:border-white/20 shadow-2xs hover:shadow-xs transition-all active:scale-95 group"
              title="View Database Messages"
            >
              <MessageSquare className="w-4 h-4 group-hover:scale-110 transition-transform" />
              {messageCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-white text-[10px] font-bold text-[#0A0A0A] flex items-center justify-center shadow-sm">
                  {messageCount}
                </span>
              )}
            </button>

            {/* GitHub Profile */}
            <a
              href="https://github.com/somnath-jamadar09"
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/6 hover:bg-white/12 text-white/70 hover:text-white border border-white/8 hover:border-white/20 shadow-2xs hover:shadow-xs transition-all"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            {/* LinkedIn Profile */}
            <a
              href="https://www.linkedin.com/in/somnath-jamadar"
              target="_blank"
              rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/6 hover:bg-white/12 text-white/70 hover:text-white border border-white/8 hover:border-white/20 shadow-2xs hover:shadow-xs transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            {/* Get in Touch CTA */}
            <a
              href="#contact"
              className="h-9 flex items-center gap-1.5 px-3.5 rounded-xl bg-white hover:bg-white/90 text-xs font-semibold text-[#0A0A0A] shadow-xs transition-all ml-1 shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </a>

            {/* Hamburger Button for tablet screen when xl nav is hidden */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden h-9 w-9 flex items-center justify-center rounded-xl bg-white/6 text-white/70 hover:text-white border border-white/8 active:scale-95 ml-1"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

          </div>

          {/* Mobile Only Controls (screens < 768px) */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={onOpenTerminal}
              className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/8 text-white/70 border border-white/10 active:scale-95"
              title="Open Terminal"
            >
              <Terminal className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenMessages}
              className="relative h-9 w-9 flex items-center justify-center rounded-xl bg-white/8 text-white/70 border border-white/10 active:scale-95"
              title="Messages"
            >
              <MessageSquare className="w-4 h-4" />
              {messageCount > 0 && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-white text-[9px] font-bold text-[#0A0A0A] flex items-center justify-center">
                  {messageCount}
                </span>
              )}
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-9 w-9 flex items-center justify-center rounded-xl bg-white/8 text-white/70 hover:text-white border border-white/10 active:scale-95"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="xl:hidden bg-[#0D0D0D]/98 backdrop-blur-2xl border-b border-white/8 px-4 pt-3 pb-5 space-y-3 shadow-xl overflow-hidden"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2.5 rounded-xl text-xs font-semibold font-mono border transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-white text-[#0A0A0A] border-white'
                          : 'bg-white/6 border-white/8 text-white/70 hover:bg-white/12 hover:text-white'
                      }`}
                    >
                      <span>{link.name}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />}
                    </a>
                  );
                })}
              </div>

              {/* Mobile Quick Action Buttons */}
              <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/8">
                <a
                  href="tel:+919545737051"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 border border-white/8 text-xs font-medium text-white/70 active:scale-95"
                >
                  <Phone className="w-3.5 h-3.5 text-emerald-400" /> Call
                </a>
                <a
                  href="https://github.com/somnath-jamadar09"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 border border-white/8 text-xs font-medium text-white/70 active:scale-95"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/somnath-jamadar"
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/6 border border-white/8 text-xs font-medium text-white/70 active:scale-95"
                >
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
