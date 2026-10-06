import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderGit2, 
  ExternalLink, 
  Github, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  X, 
  ShieldCheck, 
  Code,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

const Projects = ({ projects = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'E-Commerce & Distributed Systems', 'Healthcare & Systems Engineering', 'Fintech & Transactional Systems', 'AI-Integrated & Microservices'];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()) || p.category === selectedCategory);

  return (
    <section id="projects" className="py-12 sm:py-16 relative overflow-hidden bg-white">
      
      {/* Decorative background ambient glows */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-6 sm:mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold border border-blue-200 bg-blue-50 text-blue-700 shadow-2xs">
            <FolderGit2 className="w-3.5 h-3.5" />
            Engineering Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            High-Impact Distributed Projects
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Architected with Spring Boot, ACID guarantees, Redis distributed locking, and modern reactive frontends.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-5 sm:mb-6">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 border border-blue-600'
                    : 'bg-slate-100/80 text-slate-700 hover:text-slate-900 hover:bg-slate-200/70 border border-slate-200/80'
                }`}
              >
                {cat === 'All' ? 'All Projects' : cat.split('&')[0].trim()}
              </motion.button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filteredProjects.map((project, index) => {
            const techList = project.techList || (project.tech_stack ? project.tech_stack.split(',').map(t => t.trim()) : []);

            return (
              <motion.div
                key={project.id || project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-md shadow-slate-100/80 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-300 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Subtle Animated Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200 truncate">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={project.github_url || 'https://github.com/somnath-jamadar09'}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 border border-slate-200 transition-colors shadow-2xs"
                        title="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 font-mono mt-1 font-medium leading-relaxed">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                {/* Bottom Tech Stack & Deep Dive CTA */}
                <div className="pt-6 mt-4 space-y-4 border-t border-slate-100">
                  {/* Tech stack pill tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {techList.slice(0, 5).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md text-[10px] font-mono font-semibold bg-slate-50 text-slate-700 border border-slate-200 group-hover:border-slate-300 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                    {techList.length > 5 && (
                      <span className="px-2 py-1 rounded-md text-[10px] font-mono text-slate-500 bg-slate-100">
                        +{techList.length - 5} more
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveModalProject(project)}
                      className="flex-1 py-2.5 px-3 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-1.5 text-white shadow-md shadow-blue-500/15"
                      style={{ background: 'linear-gradient(135deg, #2563EB 0%, #4F46E5 100%)' }}
                    >
                      <Layers className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">System Architecture</span>
                    </motion.button>

                    <a
                      href={project.github_url || 'https://github.com/somnath-jamadar09'}
                      target="_blank"
                      rel="noreferrer"
                      className="px-3.5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-mono text-xs font-semibold flex items-center gap-1 border border-slate-200 transition-all shrink-0"
                    >
                      <span>Code</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/50 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative w-full max-w-3xl max-h-[88vh] rounded-2xl shadow-2xl p-6 sm:p-8 overflow-y-auto space-y-6 bg-white border border-slate-200"
            >
              
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    {activeModalProject.category}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">{activeModalProject.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-mono mt-0.5 font-semibold">{activeModalProject.tagline}</p>
                </div>

                <button
                  onClick={() => setActiveModalProject(null)}
                  className="p-2 rounded-xl bg-slate-100 text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors border border-slate-200 shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Architecture Details */}
              <div className="space-y-5">
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                    <Cpu className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>Technical & Architectural Flow</span>
                  </h4>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs sm:text-sm leading-relaxed font-mono">
                    {activeModalProject.architecture}
                  </div>
                </div>

                {/* Complete Highlights */}
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Engineering Highlights & Problem Solutions</span>
                  </h4>
                  <div className="space-y-2">
                    {(activeModalProject.highlights || []).map((hl, i) => (
                      <div key={i} className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span className="font-medium">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack List */}
                <div>
                  <h4 className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                    <Code className="w-4 h-4 text-purple-600 shrink-0" />
                    <span>Technologies & Libraries</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(activeModalProject.techList || (activeModalProject.tech_stack ? activeModalProject.tech_stack.split(',') : [])).map((t, i) => (
                      <span key={i} className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 text-slate-800 border border-slate-200">
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-mono font-semibold border border-slate-200"
                >
                  Close Spec
                </button>
                <a
                  href={activeModalProject.github_url || 'https://github.com/somnath-jamadar09'}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-mono font-bold text-xs shadow-md shadow-blue-500/20"
                >
                  <Github className="w-4 h-4 shrink-0" />
                  <span>Visit GitHub Repo</span>
                </a>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default Projects;
