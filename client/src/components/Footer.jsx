import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowUp, Heart, Code2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative border-t border-slate-200/90 py-12 overflow-hidden bg-white">

      {/* Decorative gradient blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <div className="w-6 h-6 rounded-lg bg-blue-600 text-white flex items-center justify-center font-mono font-bold text-[10px]">
                SJ
              </div>
              <h3 className="text-base font-bold text-slate-900">Somnath Jamadar</h3>
            </div>
            <p className="text-xs text-slate-500 font-mono">Software Engineer · Java, Spring Boot 3, Distributed Systems & React</p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-2.5">
            <motion.a 
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://github.com/somnath-jamadar09" 
              target="_blank" 
              rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 shadow-2xs transition-all"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="https://www.linkedin.com/in/somnath-jamadar" 
              target="_blank" 
              rel="noreferrer"
              className="h-9 w-9 flex items-center justify-center rounded-xl text-blue-700 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 shadow-2xs transition-all"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="mailto:jamadarsomnath0930@gmail.com"
              className="h-9 w-9 flex items-center justify-center rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 border border-slate-200 shadow-2xs transition-all"
              title="Email Somnath"
            >
              <Mail className="w-4 h-4" />
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="h-9 w-9 flex items-center justify-center rounded-xl text-slate-700 hover:text-blue-600 bg-slate-100 hover:bg-blue-50 border border-slate-200 shadow-2xs transition-all ml-2"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </motion.button>
          </div>

        </div>

        {/* Divider */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-slate-500 font-mono">
          <span>© {new Date().getFullYear()} Somnath Jamadar · All rights reserved.</span>
          <span className="flex items-center justify-center gap-1.5 font-medium">
            Engineered with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" /> React, TailwindCSS & Spring Boot · Pune, India
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
