import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ExperienceTimeline from './components/ExperienceTimeline';
import HackathonsCertificates from './components/HackathonsCertificates';
import ContactSection from './components/ContactSection';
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
  }, []);

  return (
    <div className="min-h-screen text-slate-200 relative font-sans" style={{ backgroundColor: '#050D1A' }}>
      
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[350px] sm:w-[700px] h-[350px] sm:h-[700px] bg-blue-600/[0.04] rounded-full blur-[100px] sm:blur-[160px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-violet-600/[0.03] rounded-full blur-[90px] sm:blur-[140px] animate-pulse-slow" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-0 w-[250px] sm:w-[400px] h-[250px] sm:h-[400px] bg-blue-500/[0.02] rounded-full blur-[80px] sm:blur-[120px]" />
        <div className="bg-grid-pattern absolute inset-0 opacity-100" />
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10">
        <Hero
          profile={profile}
          stats={stats}
        />

        <AboutSection
          profile={profile}
          stats={stats}
        />

        <Projects projects={projects} />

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
    </div>
  );
}

export default App;
