import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PrefsProvider, usePrefs, SECTIONS, scrollStore } from './context/PrefsContext';
import Fallback2D from './components/Fallback2D';
import BootLoader from './components/BootLoader';
import CustomCursor from './components/CustomCursor';
import Toaster from './components/Toaster';
import Navbar from './components/Navbar';
import ChapterRail from './components/ChapterRail';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import HackathonsCertificates from './components/HackathonsCertificates';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import ArchitectureVisualizer from './components/ArchitectureVisualizer';
import MessagesViewerModal from './components/MessagesViewerModal';

import { api } from './services/api';
import { resumeData } from './data/resumeData';

gsap.registerPlugin(ScrollTrigger);

const LazyWorldCanvas = lazy(() => import('./components/WorldCanvas'));

function WorldHost() {
  const { worldOn } = usePrefs();
  if (!worldOn) return null;
  return (
    <Suspense fallback={null}>
      <LazyWorldCanvas />
    </Suspense>
  );
}

function PortfolioShell() {
  const { motion, finePointer } = usePrefs();
  const [profile, setProfile] = useState(resumeData.profile);
  const [skills, setSkills] = useState(resumeData.skills);
  const [projects, setProjects] = useState(resumeData.projects);
  const [experiences, setExperiences] = useState(resumeData.experiences);
  const [education, setEducation] = useState(resumeData.education);
  const [achievements, setAchievements] = useState(resumeData.achievements);
  const [certifications, setCertifications] = useState(resumeData.certifications);
  const [stats, setStats] = useState(resumeData.stats);

  const [activeSection, setActiveSection] = useState('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [archOpen, setArchOpen] = useState(false);
  const [messagesOpen, setMessagesOpen] = useState(false);

  const progressBarRef = useRef(null);

  const loadData = async () => {
    try {
      api.logVisit('home');
      const [pData, sData, projData, expData, eduData, achData, statsData] = await Promise.allSettled([
        api.getProfile(),
        api.getSkills(),
        api.getProjects(),
        api.getExperience(),
        api.getEducation(),
        api.getAchievements(),
        api.getStats(),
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
        setStats((prev) => ({ ...prev, ...statsData.value }));
      }
    } catch (err) {
      console.warn('Error syncing backend data:', err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Lenis smooth scroll + GSAP ScrollTrigger + progress / active section sync
  useEffect(() => {
    let lenis = null;
    let rafCallback = null;

    const updateScrollMetrics = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const p = Math.max(0, Math.min(1, y / maxScroll));
      scrollStore.progress = p;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }

      // Active section detection
      const midY = window.innerHeight * 0.42;
      let current = 'home';
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midY && rect.bottom >= 80) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    if (motion) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      scrollStore.lenis = lenis;

      lenis.on('scroll', () => {
        ScrollTrigger.update();
        updateScrollMetrics();
      });

      rafCallback = (time) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    } else {
      window.addEventListener('scroll', updateScrollMetrics, { passive: true });
    }

    updateScrollMetrics();

    const onPointerMove = (e) => {
      if (!finePointer) return;
      scrollStore.pointer.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      scrollStore.pointer.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', updateScrollMetrics, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScrollMetrics);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', updateScrollMetrics);
      if (rafCallback) gsap.ticker.remove(rafCallback);
      if (lenis) {
        lenis.destroy();
        scrollStore.lenis = null;
      }
    };
  }, [motion, finePointer]);

  return (
    <>
      <a href="#main" className="skip-link sr-only-focusable">
        Skip to content
      </a>

      <Fallback2D />
      <WorldHost />

      <div className="scroll-progress" aria-hidden="true">
        <div ref={progressBarRef} className="scroll-progress__bar" />
      </div>

      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setResumeOpen(true)}
        onOpenArchitecture={() => setArchOpen(true)}
      />

      <main id="main" className="relative z-[1]">
        <Hero
          profile={profile}
          onOpenResume={() => setResumeOpen(true)}
        />

        <AboutSection
          profile={profile}
          stats={stats}
          onOpenResume={() => setResumeOpen(true)}
          onOpenArchitecture={() => setArchOpen(true)}
        />

        <Skills skills={skills} />

        <Projects
          projects={projects}
          onOpenArchitecture={() => setArchOpen(true)}
        />

        <ExperienceTimeline experiences={experiences} />

        <HackathonsCertificates
          achievements={achievements}
          certifications={certifications}
        />

        <EducationSection education={education} />

        <ContactSection
          profile={profile}
          onMessageSent={loadData}
          onOpenMessages={() => setMessagesOpen(true)}
        />
      </main>

      <ChapterRail activeSection={activeSection} />

      <Footer
        profile={profile}
        stats={stats}
        onOpenResume={() => setResumeOpen(true)}
        onOpenArchitecture={() => setArchOpen(true)}
        onOpenMessages={() => setMessagesOpen(true)}
      />

      <Toaster />
      <CustomCursor />
      <BootLoader />

      {/* Interactive Modals */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ArchitectureVisualizer isOpen={archOpen} onClose={() => setArchOpen(false)} />
      <MessagesViewerModal isOpen={messagesOpen} onClose={() => setMessagesOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <PrefsProvider>
      <PortfolioShell />
    </PrefsProvider>
  );
}
