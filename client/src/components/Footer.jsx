import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Github, 
  Linkedin, 
  ArrowUp, 
  Copy, 
  Check, 
  MessageCircle, 
  ExternalLink,
  Code2
} from 'lucide-react';
import { useState } from 'react';

const Footer = ({ stats }) => {
  const [copiedItem, setCopiedItem] = useState(null);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(type);
    setTimeout(() => setCopiedItem(null), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-contact" className="relative bg-[#0D0D0D] border-t border-white/8 pt-14 pb-10 overflow-hidden text-white">
      
      {/* Subtle top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Header & Back to Top */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/8">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#0A0A0A]">
                <Code2 className="w-4 h-4" />
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight">
                Somnath Jamadar<span className="text-white/25">.</span>
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-white/40 font-normal">
              Software Engineer • Java, Spring Boot, Microservices & Full-Stack Development
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="self-start sm:self-center px-3.5 py-2 rounded-xl bg-white/6 hover:bg-white/12 text-white/70 hover:text-white border border-white/8 hover:border-white/18 shadow-2xs transition-all flex items-center gap-2 text-xs font-semibold active:scale-95 group"
            title="Scroll to top of page"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Contact Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          
          {/* 1. Mobile & WhatsApp Card */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-white/8 shadow-xs hover:border-white/16 transition-all flex flex-col justify-between group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold text-white/35 uppercase tracking-wider">
                  Mobile Number
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse mr-1" />
                  Direct
                </span>
              </div>
              <div className="text-base sm:text-lg font-bold font-mono text-white tracking-tight">
                +91 9545737051
              </div>
              <p className="text-xs text-white/35 font-sans">
                Available for phone calls & WhatsApp messaging.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-4 mt-2 border-t border-white/6">
              <a
                href="tel:+919545737051"
                className="flex-1 py-1.5 px-3 rounded-lg bg-white text-[#0A0A0A] hover:bg-white/90 text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <Phone className="w-3 h-3" /> Call
              </a>
              <a
                href="https://wa.me/919545737051"
                target="_blank"
                rel="noreferrer"
                className="py-1.5 px-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
                title="Open WhatsApp Chat"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => handleCopy('9545737051', 'phone')}
                className="py-1.5 px-2.5 rounded-lg bg-white/6 hover:bg-white/12 text-white/60 border border-white/8 text-xs transition-colors"
                title="Copy Number"
              >
                {copiedItem === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* 2. Email Address Card */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-white/8 shadow-xs hover:border-white/16 transition-all flex flex-col justify-between group">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold text-white/35 uppercase tracking-wider">
                  Email Address
                </span>
                <span className="text-[10px] font-mono font-medium text-white/30">
                  Official Inbox
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold font-mono text-white break-all">
                jamadarsomnath0930@gmail.com
              </div>
              <p className="text-xs text-white/35 font-sans">
                Quick response for engineering opportunities & interviews.
              </p>
            </div>

            <div className="flex items-center gap-2 pt-4 mt-2 border-t border-white/6">
              <a
                href="mailto:jamadarsomnath0930@gmail.com"
                className="flex-1 py-1.5 px-3 rounded-lg bg-white text-[#0A0A0A] hover:bg-white/90 text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-3 h-3" /> Mail
              </a>
              <button
                onClick={() => handleCopy('jamadarsomnath0930@gmail.com', 'email')}
                className="py-1.5 px-2.5 rounded-lg bg-white/6 hover:bg-white/12 text-white/60 border border-white/8 text-xs transition-colors"
                title="Copy Email"
              >
                {copiedItem === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* 3. Location & Availability Card */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-white/8 shadow-xs hover:border-white/16 transition-all flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-semibold text-white/35 uppercase tracking-wider">
                  Location & Base
                </span>
                <MapPin className="w-3.5 h-3.5 text-white/30" />
              </div>
              <div className="text-sm sm:text-base font-bold font-sans text-white">
                Pune, Maharashtra, India
              </div>
              <p className="text-xs text-white/35 font-sans">
                Open to on-site in Pune/Bangalore/Mumbai, Hybrid & Remote roles worldwide.
              </p>
            </div>

            <div className="pt-4 mt-2 border-t border-white/6">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/40 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Immediate Joiner
              </span>
            </div>
          </div>

          {/* 4. Professional Social Links Card */}
          <div className="p-5 rounded-2xl bg-[#141414] border border-white/8 shadow-xs hover:border-white/16 transition-all flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[11px] font-mono font-semibold text-white/35 uppercase tracking-wider block">
                Professional Links
              </span>
              <div className="text-sm font-bold text-white">
                GitHub & LinkedIn
              </div>
              <p className="text-xs text-white/35 font-sans">
                Explore code repositories, open-source work & verified endorsements.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-4 mt-2 border-t border-white/6">
              <a
                href="https://github.com/somnath-jamadar09"
                target="_blank"
                rel="noreferrer"
                className="py-1.5 px-2 rounded-lg bg-white/6 hover:bg-white/12 text-white/60 hover:text-white border border-white/8 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
              >
                <Github className="w-3.5 h-3.5" /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/somnath-jamadar"
                target="_blank"
                rel="noreferrer"
                className="py-1.5 px-2 rounded-lg bg-white/6 hover:bg-white/12 text-white/60 hover:text-white border border-white/8 text-xs font-medium flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
              >
                <Linkedin className="w-3.5 h-3.5" /> LinkedIn
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Tech Stack strip */}
        <div className="pt-6 border-t border-white/6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/30 font-mono">
          <div>
            © {new Date().getFullYear()} Somnath Jamadar. All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span>Direct Mobile: <a href="tel:+919545737051" className="font-bold text-white/60 hover:text-white hover:underline">+91 9545737051</a></span>
            <span>•</span>
            <span>Pune, India</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
