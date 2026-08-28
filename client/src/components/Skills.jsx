import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Server, 
  Database, 
  Cloud, 
  Layout, 
  Cpu, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Zap, 
  Terminal, 
  Coffee, 
  GitBranch, 
  ShieldCheck,
  Search,
  SlidersHorizontal,
  Compass,
  BarChart3,
  Globe,
  Flame,
  ArrowUpRight,
  ExternalLink,
  ChevronRight,
  Grid3X3,
  Layers3,
  Tag,
  Filter,
  Check
} from 'lucide-react';

const Skills = ({ skills = [] }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [proficiencyFilter, setProficiencyFilter] = useState('All'); // 'All' | '90' | '85'
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('compact'); // 'compact' | 'grouped' | 'cloud' | 'pillars'
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [hoveredTag, setHoveredTag] = useState(null);

  const categories = [
    'All',
    'Programming Languages',
    'Backend & Architecture',
    'Databases & Caching',
    'Cloud & Infrastructure',
    'Frontend Technologies',
    'AI & Analytics'
  ];

  const categoryIcons = {
    'Programming Languages': <Code2 className="w-3.5 h-3.5" />,
    'Backend & Architecture': <Server className="w-3.5 h-3.5" />,
    'Databases & Caching': <Database className="w-3.5 h-3.5" />,
    'Cloud & Infrastructure': <Cloud className="w-3.5 h-3.5" />,
    'Frontend Technologies': <Layout className="w-3.5 h-3.5" />,
    'AI & Analytics': <Cpu className="w-3.5 h-3.5" />
  };

  // Filter skills based on Category, Proficiency Level, and Search Query
  const filteredSkills = useMemo(() => {
    return skills.filter(skill => {
      const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
      
      let matchesProficiency = true;
      if (proficiencyFilter === '90') matchesProficiency = skill.proficiency >= 90;
      else if (proficiencyFilter === '85') matchesProficiency = skill.proficiency >= 85 && skill.proficiency < 90;
      else if (proficiencyFilter === 'proficient') matchesProficiency = skill.proficiency < 85;

      const tags = Array.isArray(skill.tags) ? skill.tags : (skill.tags ? skill.tags.split(',') : []);
      const matchesSearch = searchQuery === '' || 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesProficiency && matchesSearch;
    });
  }, [skills, activeCategory, proficiencyFilter, searchQuery]);

  // Grouped skills by category for Grouped view
  const groupedSkills = useMemo(() => {
    const groups = {};
    skills.forEach(skill => {
      if (!groups[skill.category]) {
        groups[skill.category] = [];
      }
      const tags = Array.isArray(skill.tags) ? skill.tags : (skill.tags ? skill.tags.split(',') : []);
      const matchesSearch = searchQuery === '' || 
        skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      if (matchesSearch) {
        groups[skill.category].push(skill);
      }
    });
    return groups;
  }, [skills, searchQuery]);

  // Featured stack for continuous flowing ticker marquee
  const marqueeTech = [
    { name: 'Core Java', badge: 'v21 LTS', desc: 'Concurrency & OOP' },
    { name: 'Spring Boot', badge: 'v3.2+', desc: 'Microservices & REST' },
    { name: 'React.js', badge: 'v18+', desc: 'Modern SPA & Hooks' },
    { name: 'Redis', badge: 'Cache & Locks', desc: 'Distributed SETNX' },
    { name: 'Hibernate / JPA', badge: 'ORM', desc: 'Transaction Isolation' },
    { name: 'MySQL', badge: 'Relational', desc: 'ACID Transactions' },
    { name: 'Docker', badge: 'Containers', desc: 'Multi-stage Builds' },
    { name: 'AWS Cloud', badge: 'EC2 & S3', desc: 'Infrastructure' },
    { name: 'FastAPI / Python', badge: 'Async', desc: 'ML & Scripting' },
    { name: 'TailwindCSS', badge: 'Utility', desc: 'Glass & UI Design' }
  ];

  // Domain radar mastery pillars
  const domainPillars = [
    {
      title: 'Enterprise Backend & Microservices',
      icon: <Server className="w-4 h-4 text-[#141619]" />,
      score: 95,
      level: 'Production Grade',
      technologies: 'Spring Boot, Spring Security (JWT), Spring Data JPA, Hibernate, REST APIs',
      highlight: 'Engineered multi-vendor marketplaces and healthcare backends with sub-50ms API responses.'
    },
    {
      title: 'Distributed Concurrency & Caching',
      icon: <Zap className="w-4 h-4 text-[#141619]" />,
      score: 90,
      level: 'Advanced Specialist',
      technologies: 'Redis Distributed Locks (SETNX), Optimistic Locking (@Version), ACID Guarantees',
      highlight: 'Zero-oversell flash sale algorithms and double-entry immutable financial ledgers.'
    },
    {
      title: 'Modern Full-Stack & Frontend Engineering',
      icon: <Layout className="w-4 h-4 text-[#141619]" />,
      score: 88,
      level: 'Proficient Builder',
      technologies: 'React.js, Next.js, JavaScript ES6+, TailwindCSS, REST Client Integration',
      highlight: 'Responsive SPAs, modular component architectures, interactive terminal emulators.'
    },
    {
      title: 'Cloud Infrastructure & DevOps Workflows',
      icon: <Cloud className="w-4 h-4 text-[#141619]" />,
      score: 85,
      level: 'Hands-on Practitioner',
      technologies: 'AWS (EC2, S3, Lambda), Docker Containerization, GitHub Actions CI/CD, Linux Bash',
      highlight: 'Automated CI/CD pipelines, containerized deployments, secure cloud compute hosting.'
    },
    {
      title: 'AI Microservices & Applied Machine Learning',
      icon: <Cpu className="w-4 h-4 text-[#141619]" />,
      score: 86,
      level: 'AI Integrator',
      technologies: 'Gemini / OpenAI API Orchestration, TensorFlow, PyTorch, Pandas, Scikit-Learn',
      highlight: 'Async PDF parsing pipelines and semantic resume-to-job matching scoring engines.'
    }
  ];

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-[#F7F5F0]">
      
      {/* Subtle Background Glows */}
      <div className="absolute top-1/3 left-5 w-72 h-72 bg-[#E8E2D5]/40 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-5 w-72 h-72 bg-[#DDD6C7]/35 rounded-full blur-[100px] pointer-events-none" />

      {/* Infinite Flowing Live Tech Marquee */}
      <div className="mb-12 border-y border-[#DDD7CD] bg-[#EFECE6]/70 py-2.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-4">
          {[...marqueeTech, ...marqueeTech, ...marqueeTech].map((item, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ scale: 1.04 }}
              className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-[#DDD7CD] shadow-2xs text-xs font-mono shrink-0 hover:border-[#141619] transition-all cursor-default"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span className="font-bold text-[#141619] text-xs">{item.name}</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-[#EAE6DE] text-[#24272E] font-medium border border-[#DDD7CD]">
                {item.badge}
              </span>
              <span className="text-[10px] text-[#6B7280] hidden sm:inline">({item.desc})</span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-2.5 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAE6DE] border border-[#DDD7CD] text-[#141619] text-xs font-mono font-semibold shadow-2xs">
            <Zap className="w-3 h-3 text-[#141619]" />
            <span>Technical Ecosystem & Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#141619] tracking-tight">
            Skills & <span className="text-[#141619] underline decoration-[#B8B2A6] underline-offset-8 decoration-2">Tech Stack</span>
          </h2>
          <p className="text-[#4D515A] text-xs sm:text-sm max-w-xl mx-auto">
            Interactive, compact directory of production-tested frameworks, database engines, cloud services, and AI architectures.
          </p>
        </div>

        {/* View Mode Switcher, Quick Filters & Search Bar */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-3.5 mb-6 p-2 rounded-2xl bg-[#EFECE6]/80 border border-[#DDD7CD] backdrop-blur-sm">
          
          {/* Mode Switcher Tabs with Framer Motion slide */}
          <div className="flex items-center gap-1 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0">
            {[
              { id: 'compact', label: 'Compact Grid', icon: <Grid3X3 className="w-3.5 h-3.5" /> },
              { id: 'grouped', label: 'Category View', icon: <Layers3 className="w-3.5 h-3.5" /> },
              { id: 'cloud', label: 'Tech Cloud', icon: <Compass className="w-3.5 h-3.5" /> },
              { id: 'pillars', label: 'Mastery Pillars', icon: <BarChart3 className="w-3.5 h-3.5" /> }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all shrink-0 ${
                  viewMode === tab.id
                    ? 'text-[#F7F5F0]'
                    : 'text-[#4D515A] hover:text-[#141619] hover:bg-white/60'
                }`}
              >
                {viewMode === tab.id && (
                  <motion.div
                    layoutId="activeSkillViewMode"
                    className="absolute inset-0 bg-[#141619] rounded-xl shadow-xs"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{tab.icon}</span>
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Search and Level Filter */}
          <div className="flex items-center gap-2 w-full lg:w-auto">
            {/* Proficiency Filter Pills */}
            <div className="hidden sm:flex items-center gap-1 bg-white p-1 rounded-xl border border-[#DDD7CD]">
              {[
                { id: 'All', label: 'All' },
                { id: '90', label: '90%+ Expert' },
                { id: '85', label: '85%+' }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setProficiencyFilter(f.id)}
                  className={`px-2 py-1 rounded-lg text-[10px] font-mono font-semibold transition-all ${
                    proficiencyFilter === f.id
                      ? 'bg-[#141619] text-[#F7F5F0]'
                      : 'text-[#6B7280] hover:text-[#141619]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Instant Search Bar */}
            <div className="relative flex-1 lg:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#6B7280]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tech, tags (e.g. Redis)..."
                className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-white border border-[#DDD7CD] focus:border-[#141619] focus:ring-1 focus:ring-[#141619] text-xs text-[#141619] placeholder-[#8E887B] outline-none transition-all shadow-2xs"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-[#6B7280] hover:text-[#141619]"
                >
                  &times;
                </button>
              )}
            </div>
          </div>

        </div>

        {/* Category Filter Chips (Compact mode) */}
        {viewMode === 'compact' && (
          <div className="flex flex-wrap items-center justify-start sm:justify-center gap-1.5 mb-6">
            {categories.map((cat) => {
              const count = cat === 'All' 
                ? skills.length 
                : skills.filter(s => s.category === cat).length;
              const isSelected = activeCategory === cat;

              return (
                <motion.button
                  key={cat}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold font-mono transition-all ${
                    isSelected
                      ? 'bg-[#141619] text-[#F7F5F0] shadow-sm'
                      : 'bg-white/90 text-[#383D47] hover:text-[#141619] hover:bg-[#F2EFE9] border border-[#DDD7CD] shadow-2xs'
                  }`}
                >
                  <span className={isSelected ? 'text-[#F7F5F0]' : 'text-[#141619]'}>
                    {categoryIcons[cat] || <Sparkles className="w-3 h-3" />}
                  </span>
                  <span>{cat}</span>
                  <span className={`px-1.5 py-0.2 rounded-full text-[9px] ${
                    isSelected 
                      ? 'bg-[#282B32] text-[#F7F5F0]' 
                      : 'bg-[#EAE6DE] text-[#24272E]'
                  }`}>
                    {count}
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW MODE 1: COMPACT, HIGH-DENSITY ANIMATED SKILL CARDS */}
        {/* ======================================================== */}
        {viewMode === 'compact' && (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5"
          >
            <AnimatePresence>
              {filteredSkills.length === 0 ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-full p-8 text-center rounded-2xl bg-white/80 border border-[#DDD7CD] text-[#6B7280] font-mono text-xs"
                >
                  No matching technologies found for "{searchQuery}". Try clearing filters.
                </motion.div>
              ) : (
                filteredSkills.map((skill, index) => {
                  const tags = Array.isArray(skill.tags) ? skill.tags : (skill.tags ? skill.tags.split(',') : []);
                  const isTopProficiency = skill.proficiency >= 90;

                  return (
                    <motion.div
                      layout
                      key={skill.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2, delay: index * 0.02 }}
                      whileHover={{ y: -3, scale: 1.015 }}
                      onClick={() => setSelectedSkill(skill)}
                      className="group relative rounded-xl bg-white/95 border border-[#DDD7CD] hover:border-[#141619] p-3.5 backdrop-blur-sm transition-all duration-200 hover:shadow-md cursor-pointer flex flex-col justify-between overflow-hidden"
                    >
                      {/* Top micro-accent line on hover */}
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#141619] opacity-0 group-hover:opacity-100 transition-opacity" />

                      <div className="space-y-2.5">
                        
                        {/* Header: Mini Icon + Name + Percentage Badge */}
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-7 h-7 rounded-lg bg-[#F7F5F0] border border-[#DDD7CD] flex items-center justify-center text-[#141619] group-hover:bg-[#141619] group-hover:text-[#F7F5F0] transition-colors shrink-0">
                              {categoryIcons[skill.category] || <Code2 className="w-3.5 h-3.5" />}
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-xs font-bold text-[#141619] truncate group-hover:text-stone-900">
                                {skill.name}
                              </h4>
                              <p className="text-[9px] font-mono text-[#6B7280] truncate">
                                {skill.category}
                              </p>
                            </div>
                          </div>

                          {/* Compact Proficiency Pill */}
                          <div className="flex items-center gap-1 shrink-0">
                            <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                              isTopProficiency
                                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                : 'bg-[#EFECE6] text-[#141619] border border-[#DDD7CD]'
                            }`}>
                              {skill.proficiency}%
                            </span>
                          </div>
                        </div>

                        {/* Animated Mini Progress Bar */}
                        <div className="w-full bg-[#EAE6DE] rounded-full h-1 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${skill.proficiency}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className={`h-full rounded-full ${
                              isTopProficiency ? 'bg-[#141619]' : 'bg-[#4D515A]'
                            }`}
                          />
                        </div>

                        {/* Compact Tags (Limit 2-3 items) */}
                        {tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {tags.slice(0, 3).map((tag, i) => (
                              <span
                                key={i}
                                className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#F7F5F0] text-[#4D515A] border border-[#DDD7CD] truncate max-w-[120px]"
                              >
                                {tag.trim()}
                              </span>
                            ))}
                            {tags.length > 3 && (
                              <span className="px-1 py-0.5 rounded text-[9px] font-mono bg-[#EAE6DE] text-[#6B7280]">
                                +{tags.length - 3}
                              </span>
                            )}
                          </div>
                        )}

                      </div>

                      {/* Footer micro-details */}
                      <div className="pt-2 mt-2 border-t border-[#F2EFE9] flex items-center justify-between text-[9px] font-mono text-[#6B7280]">
                        <span className="flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          {isTopProficiency ? 'Production' : 'Proficient'}
                        </span>
                        <span className="text-[#141619] font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                          View &rarr;
                        </span>
                      </div>

                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* VIEW MODE 2: GROUPED BY CATEGORY (Accordion Style) */}
        {/* ======================================================== */}
        {viewMode === 'grouped' && (
          <div className="space-y-5">
            {Object.entries(groupedSkills).map(([catName, catSkills]) => {
              if (catSkills.length === 0) return null;
              return (
                <motion.div 
                  key={catName}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 sm:p-5 rounded-2xl bg-white/95 border border-[#DDD7CD] shadow-xs space-y-3.5"
                >
                  <div className="flex items-center justify-between border-b border-[#EFECE6] pb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-[#F7F5F0] border border-[#DDD7CD] text-[#141619]">
                        {categoryIcons[catName] || <Sparkles className="w-4 h-4" />}
                      </div>
                      <h3 className="text-sm font-bold font-display text-[#141619]">{catName}</h3>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#EFECE6] text-[#4D515A]">
                      {catSkills.length} Technologies
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5">
                    {catSkills.map(skill => (
                      <motion.div
                        key={skill.name}
                        whileHover={{ y: -2 }}
                        onClick={() => setSelectedSkill(skill)}
                        className="p-2.5 rounded-xl bg-[#F7F5F0] hover:bg-white border border-[#DDD7CD] hover:border-[#141619] transition-all cursor-pointer space-y-1.5 shadow-2xs group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#141619] truncate group-hover:text-black">
                            {skill.name}
                          </span>
                          <span className="text-[9px] font-mono font-bold text-[#6B7280]">
                            {skill.proficiency}%
                          </span>
                        </div>
                        <div className="w-full bg-[#EAE6DE] rounded-full h-1 overflow-hidden">
                          <div
                            className="bg-[#141619] h-full rounded-full"
                            style={{ width: `${skill.proficiency}%` }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* ======================================================== */}
        {/* VIEW MODE 3: INTERACTIVE TECH CLOUD / PILL TAGS */}
        {/* ======================================================== */}
        {viewMode === 'cloud' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-6 sm:p-8 rounded-2xl bg-white/95 border border-[#DDD7CD] shadow-xs space-y-6"
          >
            <div className="text-center max-w-lg mx-auto space-y-1">
              <h3 className="text-sm font-bold text-[#141619] font-display">Interactive Technology Badge Cloud</h3>
              <p className="text-[11px] text-[#6B7280] font-mono">Click or hover any badge to view proficiency & framework insights</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 py-2">
              {skills.map((skill, idx) => {
                const isHovered = hoveredTag === skill.name;
                return (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onMouseEnter={() => setHoveredTag(skill.name)}
                    onMouseLeave={() => setHoveredTag(null)}
                    onClick={() => setSelectedSkill(skill)}
                    className={`px-3 py-1.5 rounded-xl border font-mono text-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                      isHovered
                        ? 'bg-[#141619] text-[#F7F5F0] border-[#141619] shadow-md z-10'
                        : 'bg-[#F7F5F0] text-[#141619] border-[#DDD7CD] hover:border-[#141619]'
                    }`}
                  >
                    <span className="font-bold">{skill.name}</span>
                    <span className={`text-[9px] px-1 py-0.2 rounded-md font-bold ${
                      isHovered ? 'bg-[#282B32] text-[#F7F5F0]' : 'bg-[#EAE6DE] text-[#24272E]'
                    }`}>
                      {skill.proficiency}%
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ======================================================== */}
        {/* VIEW MODE 4: DOMAIN MASTERY PILLARS */}
        {/* ======================================================== */}
        {viewMode === 'pillars' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {domainPillars.map((pillar, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-4 sm:p-5 rounded-2xl bg-white/95 border border-[#DDD7CD] hover:border-[#141619] shadow-xs hover:shadow-md transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] text-[#141619]">
                        {pillar.icon}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-[#141619]">{pillar.title}</h3>
                        <span className="text-[10px] font-mono text-[#6B7280]">{pillar.level}</span>
                      </div>
                    </div>
                    <span className="text-sm font-bold font-mono text-[#141619]">{pillar.score}%</span>
                  </div>

                  <div className="w-full bg-[#EAE6DE] rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-[#141619] h-full rounded-full"
                      style={{ width: `${pillar.score}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-[#4D515A] leading-relaxed pt-1">
                    {pillar.highlight}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#EFECE6] text-[10px] font-mono text-[#6B7280]">
                  <strong className="text-[#141619]">Stack:</strong> {pillar.technologies}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Compact Highlights Banner */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#EFECE6] border border-[#DDD7CD] grid grid-cols-1 sm:grid-cols-3 gap-4 shadow-2xs">
          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded-xl bg-white text-[#141619] border border-[#DDD7CD] shrink-0 shadow-2xs">
              <Server className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#141619]">Spring Boot Microservices</h4>
              <p className="text-[11px] text-[#4D515A] mt-0.5">Enterprise REST APIs, Spring Security JWT chains, Hibernate/JPA ORM.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded-xl bg-white text-[#141619] border border-[#DDD7CD] shrink-0 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#141619]">Concurrency & Distributed Locks</h4>
              <p className="text-[11px] text-[#4D515A] mt-0.5">Redis `SETNX` distributed locks, `@Version` optimistic locking, ACID flows.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <div className="p-2 rounded-xl bg-white text-[#141619] border border-[#DDD7CD] shrink-0 shadow-2xs">
              <Cloud className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-[#141619]">Cloud & Containers</h4>
              <p className="text-[11px] text-[#4D515A] mt-0.5">AWS (EC2, S3), Azure AKS, Docker multi-stage builds, CI/CD pipelines.</p>
            </div>
          </div>
        </div>

      </div>

      {/* Interactive Skill Detail Drill-down Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-md bg-white border border-[#DDD7CD] rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start justify-between border-b border-[#EFECE6] pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2.5 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] text-[#141619]">
                    {categoryIcons[selectedSkill.category] || <Code2 className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#141619]">{selectedSkill.name}</h3>
                    <span className="text-[11px] font-mono text-[#6B7280]">{selectedSkill.category}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedSkill(null)}
                  className="p-1.5 rounded-lg bg-[#F7F5F0] hover:bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD] text-xs font-bold"
                >
                  &times;
                </button>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[#6B7280] text-[11px]">Evaluated Proficiency</span>
                    <span className="font-bold text-[#141619] text-[11px]">{selectedSkill.proficiency}%</span>
                  </div>
                  <div className="w-full bg-[#EAE6DE] rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-[#141619] h-full rounded-full"
                      style={{ width: `${selectedSkill.proficiency}%` }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <span className="text-[#6B7280] uppercase tracking-wider text-[9px] font-bold block">Key Sub-Concepts & Specializations</span>
                  <div className="flex flex-wrap gap-1">
                    {(Array.isArray(selectedSkill.tags) ? selectedSkill.tags : (selectedSkill.tags ? selectedSkill.tags.split(',') : [])).map((t, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md bg-[#F7F5F0] border border-[#DDD7CD] text-[#141619] text-[10px]">
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] text-[#4D515A] space-y-1">
                  <span className="font-bold text-[#141619] text-[10px] block">Production Applicability:</span>
                  <p className="text-[10px] leading-relaxed font-sans text-[#4D515A]">
                    Integrated in enterprise microservices, transactional consistency guarantees, database caching optimizations, and responsive client user interfaces.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="px-4 py-1.5 rounded-xl bg-[#141619] hover:bg-[#282B32] text-[#F7F5F0] text-xs font-mono font-bold shadow-2xs"
                >
                  Close View
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Skills;
