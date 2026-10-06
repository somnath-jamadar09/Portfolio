import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';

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
    <section id="skills" className="py-12 sm:py-16 relative overflow-hidden bg-white">

      {/* Decorative ambient background accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-5 sm:mb-7"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold border border-purple-200 bg-purple-50 text-purple-700 shadow-2xs">
            <Code2 className="w-3.5 h-3.5" />
            Full Technical Repertoire
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Skills & Core Toolset
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto">
            Battle-tested technologies and frameworks utilized to construct high-throughput production systems.
          </p>
        </motion.div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-5 sm:mb-6">
          {CATEGORIES.map(cat => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25 border border-purple-600'
                    : 'bg-slate-100 text-slate-700 hover:text-slate-900 hover:bg-slate-200/80 border border-slate-200/80 shadow-2xs'
                }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>

        {/* Logo pills grid with spring hover micro-animations */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3 max-w-4xl mx-auto">
          {filtered.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, delay: i * 0.015 }}
              whileHover={{ y: -4, scale: 1.06 }}
              title={tech.name}
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-white border border-slate-200 shadow-xs hover:shadow-lg hover:shadow-purple-500/10 hover:border-purple-300 transition-all cursor-default group"
            >
              <i className={`${tech.icon} text-xl sm:text-2xl leading-none`} />
              <span className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-purple-700 transition-colors whitespace-nowrap">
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
