import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Map skill names to devicon class names (https://devicon.dev/)
// Format: devicon-<name>-<variant> colored | plain | original
const TECH_LOGOS = [
  // Programming Languages
  { name: 'Java',         icon: 'devicon-java-plain colored',        category: 'Languages' },
  { name: 'Python',       icon: 'devicon-python-plain colored',      category: 'Languages' },
  { name: 'JavaScript',   icon: 'devicon-javascript-plain colored',  category: 'Languages' },
  { name: 'TypeScript',   icon: 'devicon-typescript-plain colored',  category: 'Languages' },

  // Backend & Architecture
  { name: 'Spring Boot',  icon: 'devicon-spring-plain colored',      category: 'Backend' },
  { name: 'Hibernate',    icon: 'devicon-hibernate-plain colored',   category: 'Backend' },
  { name: 'FastAPI',      icon: 'devicon-fastapi-plain colored',     category: 'Backend' },
  { name: 'Node.js',      icon: 'devicon-nodejs-plain colored',      category: 'Backend' },
  { name: 'Django',       icon: 'devicon-django-plain colored',      category: 'Backend' },
  { name: 'Flask',        icon: 'devicon-flask-original colored',    category: 'Backend' },

  // Databases & Caching
  { name: 'MySQL',        icon: 'devicon-mysql-plain colored',       category: 'Databases' },
  { name: 'PostgreSQL',   icon: 'devicon-postgresql-plain colored',  category: 'Databases' },
  { name: 'MongoDB',      icon: 'devicon-mongodb-plain colored',     category: 'Databases' },
  { name: 'Redis',        icon: 'devicon-redis-plain colored',       category: 'Databases' },

  // Cloud & Infrastructure
  { name: 'AWS',          icon: 'devicon-amazonwebservices-plain-wordmark colored', category: 'Cloud' },
  { name: 'Docker',       icon: 'devicon-docker-plain colored',      category: 'Cloud' },
  { name: 'Kubernetes',   icon: 'devicon-kubernetes-plain colored',  category: 'Cloud' },
  { name: 'GitHub',       icon: 'devicon-github-original colored',   category: 'Cloud' },
  { name: 'Linux',        icon: 'devicon-linux-plain colored',       category: 'Cloud' },

  // Frontend
  { name: 'React',        icon: 'devicon-react-original colored',    category: 'Frontend' },
  { name: 'Next.js',      icon: 'devicon-nextjs-plain colored',      category: 'Frontend' },
  { name: 'TailwindCSS',  icon: 'devicon-tailwindcss-plain colored', category: 'Frontend' },
  { name: 'HTML5',        icon: 'devicon-html5-plain colored',       category: 'Frontend' },
  { name: 'CSS3',         icon: 'devicon-css3-plain colored',        category: 'Frontend' },

  // AI & Analytics
  { name: 'TensorFlow',   icon: 'devicon-tensorflow-original colored', category: 'AI & ML' },
  { name: 'PyTorch',      icon: 'devicon-pytorch-original colored',  category: 'AI & ML' },
  { name: 'NumPy',        icon: 'devicon-numpy-plain colored',       category: 'AI & ML' },
  { name: 'Pandas',       icon: 'devicon-pandas-plain colored',      category: 'AI & ML' },
  { name: 'OpenAI',       icon: 'devicon-openai-plain colored',      category: 'AI & ML' },
];

const CATEGORIES = ['All', 'Languages', 'Backend', 'Databases', 'Cloud', 'Frontend', 'AI & ML'];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? TECH_LOGOS
    : TECH_LOGOS.filter(t => t.category === activeCategory);

  return (
    <section id="skills" className="py-16 sm:py-24 relative overflow-hidden">

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <div className="text-center space-y-3 mb-8 sm:mb-12">
          <span
            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium border"
            style={{ background: 'rgba(139,92,246,0.08)', borderColor: 'rgba(139,92,246,0.2)', color: '#A78BFA' }}
          >
            Technical Stack
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm lg:text-base max-w-lg mx-auto">
            Technologies I use to build production-grade systems.
          </p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-6 sm:mb-8">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium transition-all"
                style={
                  isActive
                    ? { background: 'rgba(139,92,246,0.18)', border: '1px solid rgba(139,92,246,0.4)', color: '#C4B5FD' }
                    : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94A3B8' }
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Logo pills — compact, fits ~2 rows */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
          {filtered.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.18, delay: i * 0.015 }}
              whileHover={{ y: -3, scale: 1.04 }}
              title={tech.name}
              className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg cursor-default group transition-all"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.07)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(139,92,246,0.1)';
                e.currentTarget.style.borderColor = 'rgba(139,92,246,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
              }}
            >
              <i className={`${tech.icon} text-lg sm:text-xl leading-none`} />
              <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 group-hover:text-slate-200 transition-colors whitespace-nowrap">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
