import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ParticleBackground from './components/ParticleBackground';
import AboutSection from './components/AboutSection';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ExperienceTimeline from './components/ExperienceTimeline';
import HackathonsCertificates from './components/HackathonsCertificates';
import ContactSection from './components/ContactSection';
import InteractiveTerminal from './components/InteractiveTerminal';
import MessagesViewerModal from './components/MessagesViewerModal';
import Footer from './components/Footer';
import { api } from './services/api';
import { resumeData } from './data/resumeData';

function App() {
  const [profile, setProfile] = useState(resumeData.profile);
  const [skills, setSkills] = useState(resumeData.skills);
  const [projects, setProjects] = useState(resumeData.projects);
  const [experiences, setExperiences] = useState(resumeData.experiences);
  const [education, setEducation] = useState(resumeData.education);
  const [achievements, setAchievements] = useState(resumeData.achievements);
  const [certifications, setCertifications] = useState(resumeData.certifications);
  const [stats, setStats] = useState(resumeData.stats);
  const [messageCount, setMessageCount] = useState(1);

  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isMessagesOpen, setIsMessagesOpen] = useState(false);

  // Fetch initial data from backend API
  const loadData = async () => {
    try {
      // Log visit
      api.logVisit('home');

      // Fetch all endpoints concurrently
      const [
        pData,
        sData,
        projData,
        expData,
        eduData,
        achData,
        msgData,
        statsData
      ] = await Promise.allSettled([
        api.getProfile(),
        api.getSkills(),
        api.getProjects(),
        api.getExperience(),
        api.getEducation(),
        api.getAchievements(),
        api.getMessages(),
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
      if (msgData.status === 'fulfilled' && msgData.value) {
        setMessageCount(msgData.value.length);
      }
      if (statsData.status === 'fulfilled' && statsData.value) {
        setStats(prev => ({ ...prev, ...statsData.value }));
      }
    } catch (err) {
      console.warn('Error syncing backend database data:', err);
    }
  };

  useEffect(() => {
    loadData();

    // Global shortcut for terminal: ~ or ` or Ctrl+K
    const handleKeyDown = (e) => {
      if (e.key === '`' || e.key === '~' || (e.ctrlKey && e.key === 'k')) {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsTerminalOpen(false);
        setIsMessagesOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#141619] relative selection:bg-[#141619] selection:text-[#F7F5F0] font-sans">
      
      {/* Dynamic Canvas Particles & Constellations */}
      <ParticleBackground />

      {/* Navigation Header */}
      <Navbar
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenMessages={() => setIsMessagesOpen(true)}
        messageCount={messageCount}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <Hero
          onOpenTerminal={() => setIsTerminalOpen(true)}
          profile={profile}
          stats={stats}
        />

        <AboutSection
          profile={profile}
          stats={stats}
        />

        <Projects
          projects={projects}
        />

        <Skills
          skills={skills}
        />

        <ExperienceTimeline
          experiences={experiences}
          education={education}
        />

        <HackathonsCertificates
          achievements={achievements}
          certifications={certifications}
        />

        <ContactSection
          onMessageSent={() => {
            setMessageCount(prev => prev + 1);
            loadData();
          }}
          onOpenMessages={() => setIsMessagesOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer stats={stats} />

      {/* Interactive Terminal Modal */}
      <InteractiveTerminal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

      {/* SQLite Database Messages Drawer / Modal */}
      <MessagesViewerModal
        isOpen={isMessagesOpen}
        onClose={() => {
          setIsMessagesOpen(false);
          loadData();
        }}
      />

    </div>
  );
}

export default App;
