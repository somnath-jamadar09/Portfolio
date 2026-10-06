import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Projects from './components/Projects';
import ArchitectureVisualizer from './components/ArchitectureVisualizer';
import Skills from './components/Skills';
import ExperienceTimeline from './components/ExperienceTimeline';
import HackathonsCertificates from './components/HackathonsCertificates';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import InteractiveTerminal from './components/InteractiveTerminal';
import { api } from './services/api';
import { resumeData } from './data/resumeData';
import { Terminal, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const [profile, setProfile] = useState(resumeData.profile);
  const [skills, setSkills] = useState(resumeData.skills);
  const [projects, setProjects] = useState(resumeData.projects);
  const [experiences, setExperiences] = useState(resumeData.experiences);
  const [education, setEducation] = useState(resumeData.education);
  const [achievements, setAchievements] = useState(resumeData.achievements);
  const [certifications, setCertifications] = useState(resumeData.certifications);
  const [stats, setStats] = useState(resumeData.stats);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });

  const loadData = async () => {
    try {
      api.logVisit('home');
      const [
        pData, sData, projData, expData, eduData, achData, statsData
      ] = await Promise.allSettled([
        api.getProfile(),
        api.getSkills(),
        api.getProjects(),
        api.getExperience(),
        api.getEducation(),
        api.getAchievements(),
        api.getStats()
      ]);

      if (pData.status === 'fulfilled' && pData.value) setProfile(pData.value);
      if (sData.status === 'fulfilled' && sData.value) setSkills(sData.value);
      if (projData.status === 'fulfilled' && projData.value) setProjects(projData.value);
      if (expData.status === 'fulfilled' && expData.value) setExperiences(expData.value);
      if (eduData.status === 'fulfilled' && eduData.value) setEducation(eduData.value);
      if (achData.status === 'fulfilled' && achData.value) {
        setAchievements(achData.value.achievements || resumeData.achievements);
        setCertifications(achData.value.certifications || resumeData.certifications);
      }
      if (statsData.status === 'fulfilled' && statsData.value) {
        setStats(prev => ({ ...prev, ...statsData.value }));
      }
    } catch (err) {
      console.warn('Error syncing backend data:', err);
    }
  };

  useEffect(() => {
    loadData();

    // Mouse movement tracker for dynamic white background illumination
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    // Keyboard shortcut for CLI: backtick / tilde
    const handleKeyDown = (e) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        setTerminalOpen(prev => !prev);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div className="min-h-screen text-slate-900 bg-white relative font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">
      
      {/* Dynamic Interactive Particle Canvas */}
      <ParticleBackground />

      {/* Interactive Cursor Spotlight illumination */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300 hidden md:block"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.07), transparent 75%)`
        }}
      />

      {/* Floating Animated Mesh Gradients on Pure White Surface */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Indigo / Blue Orb */}
        <div className="absolute top-0 left-1/4 w-[400px] sm:w-[650px] h-[400px] sm:h-[650px] bg-gradient-to-br from-blue-200/35 to-indigo-200/25 rounded-full blur-[100px] sm:blur-[140px] animate-pulse-slow" />
        
        {/* Soft Violet / Purple Orb */}
        <div className="absolute bottom-1/4 right-1/4 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-tr from-purple-200/30 to-pink-200/20 rounded-full blur-[90px] sm:blur-[130px] animate-float-slow" style={{ animationDelay: '2s' }} />
        
        {/* Soft Emerald / Teal Orb */}
        <div className="absolute top-1/2 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-emerald-200/20 rounded-full blur-[80px] sm:blur-[120px] animate-float-reverse" />
        
        {/* Soft Amber Accent Orb */}
        <div className="absolute top-3/4 right-10 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-amber-200/20 rounded-full blur-[80px] sm:blur-[110px] animate-float" />
        
        {/* Crisp Light Grid Pattern */}
        <div className="bg-grid-pattern-light absolute inset-0 opacity-80" />
      </div>

      {/* Navigation */}
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero
          profile={profile}
          stats={stats}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <AboutSection
          profile={profile}
          stats={stats}
        />

        <Projects projects={projects} />

        <ArchitectureVisualizer />

        <Skills skills={skills} />

        <ExperienceTimeline
          experiences={experiences}
          education={education}
        />

        <HackathonsCertificates
          achievements={achievements}
          certifications={certifications}
        />

        <ContactSection
          onMessageSent={loadData}
        />
      </main>

      <Footer stats={stats} />

      {/* Floating Animated CLI Terminal Trigger Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        whileHover={{ scale: 1.08, y: -3 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => setTerminalOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-slate-200/90 text-slate-800 shadow-xl shadow-slate-200/80 hover:shadow-2xl hover:border-blue-300 hover:text-blue-600 font-mono text-xs font-semibold backdrop-blur-md group"
        title="Launch Interactive Terminal (Press ~)"
      >
        <div className="relative">
          <Terminal className="w-4 h-4 text-blue-600 group-hover:rotate-12 transition-transform" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
        </div>
        <span className="font-bold">Terminal CLI</span>
        <span className="hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-500">~</span>
      </motion.button>

      {/* Interactive Terminal Modal */}
      <InteractiveTerminal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

    </div>
  );
}

export default App;
