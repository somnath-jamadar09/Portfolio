import React from 'react';
import { Github, Linkedin, Mail, ArrowUp, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative border-t py-10 overflow-hidden" style={{ background: '#030A15', borderColor: 'rgba(255,255,255,0.06)' }}>

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">

          {/* Brand */}
          <div className="text-center sm:text-left space-y-1">
            <h3 className="text-base font-bold text-white">Somnath Jamadar</h3>
            <p className="text-xs text-slate-500 font-mono">Software Engineer · Java, Spring Boot & React</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-3">
            <a href="https://github.com/somnath-jamadar09" target="_blank" rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white border border-white/8 hover:border-white/18 hover:bg-white/6 transition-all"
              title="GitHub Profile">
              <Github className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/in/somnath-jamadar" target="_blank" rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white border border-white/8 hover:border-white/18 hover:bg-white/6 transition-all"
              title="LinkedIn Profile">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="mailto:jamadarsomnath0930@gmail.com"
              className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white border border-white/8 hover:border-white/18 hover:bg-white/6 transition-all"
              title="Email Somnath">
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="h-9 w-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-white border border-white/8 hover:border-white/18 hover:bg-white/6 transition-all ml-1 sm:ml-2"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-center sm:text-left text-xs text-slate-500 font-mono">
          <span>© {new Date().getFullYear()} Somnath Jamadar · All rights reserved.</span>
          <span className="flex items-center justify-center gap-1.5">
            Built with <Heart className="w-3 h-3 text-red-500/60" /> React + Spring Boot · Pune, India
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
