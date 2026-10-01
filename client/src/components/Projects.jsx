import React, { useState } from 'react';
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
  Workflow
} from 'lucide-react';

const Projects = ({ projects = [] }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);

  const categories = ['All', 'E-Commerce & Distributed Systems', 'Healthcare & Systems Engineering', 'Fintech & Transactional Systems', 'AI-Integrated & Microservices'];

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category.toLowerCase().includes(selectedCategory.toLowerCase()) || p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      
      {/* Background radial dark glow */}


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border"
            style={{ background: 'rgba(59,130,246,0.08)', borderColor: 'rgba(59,130,246,0.2)', color: '#60A5FA' }}>
            <FolderGit2 className="w-3.5 h-3.5" />
            Featured Projects
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Engineering Projects
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Architected with Spring Boot, ACID transactions, Redis distributed caching, and React.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'text-white'
                  : 'text-slate-400 hover:text-white border border-white/8 bg-white/3 hover:bg-white/6'
              }`}
              style={selectedCategory === cat ? { background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', color: '#60A5FA' } : {}}
            >
              {cat === 'All' ? 'All Projects' : cat.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const techList = project.techList || (project.tech_stack ? project.tech_stack.split(',').map(t => t.trim()) : []);
            const highlights = project.highlights || [];

            return (
              <div
                key={project.id || project.title}
                className="rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group relative overflow-hidden"
                style={{ background: 'rgba(8,15,30,0.85)', borderColor: 'rgba(255,255,255,0.06)' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
              >
                {/* Top Line */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-slate-400 border border-white/8" style={{ background: 'rgba(255,255,255,0.04)' }}>
                      {project.category}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.github_url || 'https://github.com/somnath-jamadar09'}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/12 text-white/50 hover:text-white border border-white/8 transition-colors shadow-xs"
                        title="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-100 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-1 font-medium leading-snug">
                      {project.tagline}
                    </p>
                  </div>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 pt-2 border-t border-white/6">
                    <div className="text-[11px] font-mono text-white/30 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                      <Workflow className="w-3.5 h-3.5 text-white/25" />
                      <span>Key Engineering Highlights</span>
                    </div>

                    <div className="space-y-1.5">
                      {highlights.slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-white/50">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span className="leading-tight font-medium">{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Tech Stack & Deep Dive CTA */}
                <div className="pt-6 space-y-4">
                  {/* Tech stack pill tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {techList.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium text-slate-400 border border-white/8"
                        style={{ background: 'rgba(255,255,255,0.04)' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="flex-1 py-2.5 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99] text-white"
                      style={{ background: 'linear-gradient(135deg, #3B82F6, #6D28D9)' }}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Inspect System Specs</span>
                    </button>

                    <a
                      href={project.github_url || 'https://github.com/somnath-jamadar09'}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl text-slate-400 hover:text-white border border-white/8 hover:border-white/16 font-mono text-xs font-semibold flex items-center gap-1.5 transition-all"
                      style={{ background: 'rgba(255,255,255,0.04)' }}
                    >
                      <span>Code</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)' }}>
          <div className="relative w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl p-6 sm:p-8 overflow-y-auto space-y-6 border" style={{ background: 'rgba(8,15,30,0.98)', borderColor: 'rgba(59,130,246,0.15)' }}>
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-white/6 text-white/50 border border-white/8">
                  {activeModalProject.category}
                </span>
                <h3 className="text-2xl font-bold text-white mt-2">{activeModalProject.title}</h3>
                <p className="text-xs sm:text-sm text-white/45 font-mono mt-0.5 font-semibold">{activeModalProject.tagline}</p>
              </div>

              <button
                onClick={() => setActiveModalProject(null)}
                className="p-2 rounded-lg bg-white/6 text-white/60 hover:text-white hover:bg-white/12 transition-colors border border-white/8"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Architecture Details */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-mono text-white/35 uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Cpu className="w-4 h-4 text-white/30" />
                  <span>Technical & Architectural Flow</span>
                </h4>
                <div className="p-4 rounded-xl bg-white/[0.03] border border-white/8 text-white/50 text-xs sm:text-sm leading-relaxed font-mono">
                  {activeModalProject.architecture}
                </div>
              </div>

              {/* Complete Highlights */}
              <div>
                <h4 className="text-xs font-mono text-white/35 uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Engineering Highlights & Problem Solutions</span>
                </h4>
                <div className="space-y-2">
                  {(activeModalProject.highlights || []).map((hl, i) => (
                    <div key={i} className="p-3 rounded-lg bg-white/[0.03] border border-white/8 flex items-start gap-2.5 text-xs sm:text-sm text-white/50">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="font-medium">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack List */}
              <div>
                <h4 className="text-xs font-mono text-white/35 uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Code className="w-4 h-4 text-white/30" />
                  <span>Technologies & Libraries</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(activeModalProject.techList || (activeModalProject.tech_stack ? activeModalProject.tech_stack.split(',') : [])).map((t, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-white/[0.04] text-white/55 border border-white/8">
                      {t.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-white/8 flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-4 py-2 rounded-xl bg-white/5 text-white/60 hover:text-white hover:bg-white/10 text-xs font-mono font-semibold border border-white/8"
              >
                Close Spec
              </button>
              <a
                href={activeModalProject.github_url || 'https://github.com/somnath-jamadar09'}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-white hover:bg-white/90 text-[#0A0A0A] font-mono font-bold text-xs shadow-[0_4px_14px_rgba(255,255,255,0.1)]"
              >
                <Github className="w-4 h-4" />
                <span>Visit GitHub Repo</span>
              </a>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default Projects;
