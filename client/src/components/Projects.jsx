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
    <section id="projects" className="py-24 relative overflow-hidden bg-[#F7F5F0]">
      
      {/* Background radial warm glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#E8E2D5]/35 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAE6DE] border border-[#DDD7CD] text-[#141619] text-xs font-mono font-semibold shadow-xs">
            <FolderGit2 className="w-3.5 h-3.5 text-[#141619]" />
            <span>Featured Software Engineering Projects</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#141619] tracking-tight">
            High-Impact <span className="text-[#141619] underline decoration-[#B8B2A6] underline-offset-8 decoration-2">Engineering Systems</span>
          </h2>
          <p className="text-[#4D515A] text-sm sm:text-base max-w-2xl mx-auto">
            Architected with Spring Boot, ACID transactions, Redis distributed caching, and modern React interfaces.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all ${
                selectedCategory === cat
                  ? 'bg-[#141619] text-[#F7F5F0] shadow-[0_4px_14px_rgba(20,22,25,0.18)]'
                  : 'bg-white text-[#383D47] hover:text-[#141619] hover:bg-[#F2EFE9] border border-[#DDD7CD] shadow-xs'
              }`}
            >
              {cat === 'All' ? '⚡ All Projects' : cat.split('&')[0].trim()}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const techList = project.techList || (project.tech_stack ? project.tech_stack.split(',').map(t => t.trim()) : []);
            const highlights = project.highlights || [];

            return (
              <div
                key={project.id || project.title}
                className="rounded-2xl bg-white/95 border border-[#DDD7CD] hover:border-[#141619] p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:shadow-xl flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-[#141619] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-4">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD]">
                      {project.category}
                    </span>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.github_url || 'https://github.com/somnath-jamadar09'}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-[#F7F5F0] hover:bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD] transition-colors shadow-xs"
                        title="View GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <div>
                    <h3 className="text-xl font-bold text-[#141619] group-hover:text-black transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4D515A] font-mono mt-1 font-semibold leading-snug">
                      {project.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-[#4D515A] text-xs sm:text-sm leading-relaxed font-normal">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <div className="space-y-2 pt-2 border-t border-[#EFECE6]">
                    <div className="text-[11px] font-mono text-[#6B7280] uppercase tracking-wider flex items-center gap-1.5 font-bold">
                      <Workflow className="w-3.5 h-3.5 text-[#141619]" />
                      <span>Key Engineering Highlights</span>
                    </div>

                    <div className="space-y-1.5">
                      {highlights.slice(0, 3).map((hl, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#383D47]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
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
                        className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium bg-[#F7F5F0] text-[#24272E] border border-[#DDD7CD]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => setActiveModalProject(project)}
                      className="flex-1 py-2.5 rounded-xl bg-[#141619] hover:bg-[#282B32] text-[#F7F5F0] font-mono text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_4px_14px_rgba(20,22,25,0.18)] hover:scale-[1.01] active:scale-[0.99]"
                    >
                      <Layers className="w-3.5 h-3.5 text-[#DDD7CD]" />
                      <span>Inspect System Specs</span>
                    </button>

                    <a
                      href={project.github_url || 'https://github.com/somnath-jamadar09'}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2.5 rounded-xl bg-[#F7F5F0] hover:bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD] font-mono text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-3xl max-h-[90vh] bg-white border border-[#DDD7CD] rounded-2xl shadow-2xl p-6 sm:p-8 overflow-y-auto space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#EFECE6] pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold bg-[#EAE6DE] text-[#141619] border border-[#DDD7CD]">
                  {activeModalProject.category}
                </span>
                <h3 className="text-2xl font-bold text-[#141619] mt-2">{activeModalProject.title}</h3>
                <p className="text-xs sm:text-sm text-[#4D515A] font-mono mt-0.5 font-semibold">{activeModalProject.tagline}</p>
              </div>

              <button
                onClick={() => setActiveModalProject(null)}
                className="p-2 rounded-lg bg-[#F7F5F0] text-[#141619] hover:bg-[#EAE6DE] transition-colors border border-[#DDD7CD]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Architecture Details */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-mono text-[#6B7280] uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Cpu className="w-4 h-4 text-[#141619]" />
                  <span>Technical & Architectural Flow</span>
                </h4>
                <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#DDD7CD] text-[#383D47] text-xs sm:text-sm leading-relaxed font-mono">
                  {activeModalProject.architecture}
                </div>
              </div>

              {/* Complete Highlights */}
              <div>
                <h4 className="text-xs font-mono text-[#6B7280] uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Engineering Highlights & Problem Solutions</span>
                </h4>
                <div className="space-y-2">
                  {(activeModalProject.highlights || []).map((hl, i) => (
                    <div key={i} className="p-3 rounded-lg bg-[#F7F5F0] border border-[#DDD7CD] flex items-start gap-2.5 text-xs sm:text-sm text-[#383D47]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="font-medium">{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack List */}
              <div>
                <h4 className="text-xs font-mono text-[#6B7280] uppercase tracking-wider flex items-center gap-1.5 mb-2 font-bold">
                  <Code className="w-4 h-4 text-[#141619]" />
                  <span>Technologies & Libraries</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(activeModalProject.techList || (activeModalProject.tech_stack ? activeModalProject.tech_stack.split(',') : [])).map((t, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-[#F7F5F0] text-[#141619] border border-[#DDD7CD]">
                      {t.trim()}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-4 border-t border-[#EFECE6] flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveModalProject(null)}
                className="px-4 py-2 rounded-xl bg-[#F7F5F0] text-[#141619] hover:bg-[#EAE6DE] text-xs font-mono font-semibold border border-[#DDD7CD]"
              >
                Close Spec
              </button>
              <a
                href={activeModalProject.github_url || 'https://github.com/somnath-jamadar09'}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#141619] hover:bg-[#282B32] text-[#F7F5F0] font-mono font-bold text-xs shadow-[0_4px_14px_rgba(20,22,25,0.18)]"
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
