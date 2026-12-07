import React, { useEffect, useState } from 'react';
import { X, Download, ExternalLink, FileText, Eye } from 'lucide-react';

export default function ResumeModal({ isOpen, onClose }) {
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'formatted' : 'pdf'
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pdfUrl = '/Somnath_Jamadar_Resume.pdf';

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-2 sm:p-6 bg-[#05080ee6] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Somnath Jamadar Résumé"
    >
      <div className="relative w-full max-w-4xl h-[92vh] flex flex-col rounded-2xl sm:rounded-3xl bg-[#080d15] border border-[#1b283a] shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden">
        <div
          className="absolute top-0 left-10 right-10 h-[1px]"
          style={{ background: 'linear-gradient(90deg, transparent, #34e58c, #5cc8ff, transparent)' }}
        />

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-5 py-3.5 bg-[#0c131e] border-b border-[#1b283a]">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#34e58c18] border border-[#34e58c44] text-[#34e58c] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-[#f5f8fb] truncate">
                Somnath Jamadar — Résumé
              </h2>
              <p className="font-mono text-[10.5px] sm:text-[11px] text-[#9dadbe] truncate">
                Java Full Stack Developer · 8.04 CGPA
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setViewMode((m) => (m === 'pdf' ? 'formatted' : 'pdf'))}
              className="btn btn-ghost min-h-[38px] px-3 py-1.5 text-xs"
            >
              <Eye className="w-3.5 h-3.5 text-[#5cc8ff]" />
              <span>{viewMode === 'pdf' ? 'Mobile View' : 'PDF View'}</span>
            </button>

            <a
              href={pdfUrl}
              download="Somnath_Jamadar_Resume.pdf"
              className="btn btn-primary min-h-[38px] px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost min-h-[38px] px-3 py-1.5 text-xs hidden sm:inline-flex"
              title="Open PDF in new tab"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="btn btn-ghost btn-icon min-h-[38px] w-[38px] h-[38px]"
              aria-label="Close résumé viewer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        {viewMode === 'pdf' ? (
          <div className="flex-1 bg-[#05080e] relative overflow-hidden">
            <iframe
              src={`${pdfUrl}#toolbar=0&navpanes=0&view=FitH`}
              title="Somnath Jamadar Resume PDF"
              className="w-full h-full border-0"
            />
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#05080e]">
            <div className="max-w-3xl mx-auto rounded-2xl bg-white text-slate-900 p-5 sm:p-8 shadow-xl space-y-4 text-xs sm:text-[13px] leading-relaxed font-serif">
              <div className="text-center border-b border-slate-300 pb-3">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-950">Somnath Jamadar</h3>
                <p className="font-bold text-slate-800 mt-0.5">
                  Java Full Stack Developer | Bachelor of Engineering (CSE)
                </p>
                <p className="text-slate-700 mt-1">
                  +91 9545737051 ·{' '}
                  <a href="mailto:jamadarsomnath0930@gmail.com" className="text-blue-700 underline">
                    jamadarsomnath0930@gmail.com
                  </a>{' '}
                  · Pune, Maharashtra, India
                </p>
                <p className="mt-0.5">
                  <a
                    href="https://www.linkedin.com/in/somnath-jamadar"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 underline"
                  >
                    linkedin.com/in/somnath-jamadar
                  </a>{' '}
                  ·{' '}
                  <a
                    href="https://github.com/somnath-jamadar09"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-700 underline"
                  >
                    github.com/somnath-jamadar09
                  </a>
                </p>
              </div>

              <section>
                <h4 className="font-bold uppercase tracking-wide border-b border-slate-400 pb-0.5 mb-1.5 text-slate-950">
                  Summary
                </h4>
                <p>
                  Final-year B.E. (CSE) <strong>Java Full Stack Developer</strong> with a strong foundation in Core Java,
                  OOP, Collections and Exception Handling, building RESTful APIs with Spring Boot, Spring MVC, Spring
                  Security, JWT, Hibernate/JPA and MySQL, plus MongoDB, PostgreSQL and Redis. Experienced in React.js
                  frontends, API testing with Postman and Swagger, Git/GitHub, and Docker / Docker Compose deployment.
                </p>
              </section>

              <section>
                <h4 className="font-bold uppercase tracking-wide border-b border-slate-400 pb-0.5 mb-1.5 text-slate-950">
                  Technical Skills
                </h4>
                <ul className="list-disc pl-4 space-y-0.5">
                  <li><strong>Java Backend:</strong> Core Java, OOP, Collections, Exception Handling, Spring Boot, Spring MVC, Spring Security, JWT, Hibernate/JPA, RESTful APIs, Microservices</li>
                  <li><strong>Frontend:</strong> HTML5, CSS3, JavaScript, React.js, Next.js, TailwindCSS, responsive web design</li>
                  <li><strong>Databases:</strong> MySQL, PostgreSQL, MongoDB, Redis</li>
                  <li><strong>API Testing &amp; DevOps:</strong> Postman, Swagger, Maven, Docker, Docker Compose, CI/CD, Linux, Kubernetes, AWS, Azure AKS</li>
                  <li><strong>Other Backend &amp; ML:</strong> Node.js, Express.js, FastAPI, Django, Flask, Python, TensorFlow, PyTorch, NumPy, Pandas</li>
                </ul>
              </section>

              <section>
                <h4 className="font-bold uppercase tracking-wide border-b border-slate-400 pb-0.5 mb-1.5 text-slate-950">
                  Work Experience
                </h4>
                <div className="space-y-2">
                  <div>
                    <div className="flex flex-wrap justify-between font-bold">
                      <span>Web Developer Intern – CodSoft Pvt Ltd, Remote</span>
                      <span>Jan 2026 – Feb 2026</span>
                    </div>
                    <ul className="list-disc pl-4">
                      <li>Developed responsive full-stack web applications using HTML, CSS and JavaScript; integrated REST APIs.</li>
                      <li>Tested API endpoints with Postman and collaborated using Git/GitHub.</li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex flex-wrap justify-between font-bold">
                      <span>Machine Learning Intern – Prodigy Infotech, Remote</span>
                      <span>Feb 2026 – Mar 2026</span>
                    </div>
                    <ul className="list-disc pl-4">
                      <li>Built and evaluated ML classification/regression models in Python; handled preprocessing and feature engineering.</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h4 className="font-bold uppercase tracking-wide border-b border-slate-400 pb-0.5 mb-1.5 text-slate-950">
                  Projects
                </h4>
                <ul className="list-disc pl-4 space-y-1">
                  <li><strong>MarketHub — Smart Multi-Vendor E-Commerce Platform:</strong> RESTful APIs, RBAC (Admin/Vendor/Customer), JWT + bcrypt, MySQL, Razorpay.</li>
                  <li><strong>OSINT Multimodal Verification Engine:</strong> Multimodal AI + OSINT claim verification (Python, FastAPI) — Top 50 of 2300 teams at VIT APEX 2.0.</li>
                  <li><strong>Self-Hosted Air-Gapped Hackathon Platform:</strong> Offline MERN + FastAPI judging normalization, containerized with Docker Compose.</li>
                </ul>
              </section>

              <section>
                <h4 className="font-bold uppercase tracking-wide border-b border-slate-400 pb-0.5 mb-1.5 text-slate-950">
                  Education
                </h4>
                <div className="space-y-1">
                  <div className="flex flex-wrap justify-between gap-1">
                    <span><strong>BE (CSE)</strong> – Savitribai Phule Pune University (SPPU)</span>
                    <span><strong>2023–2027 (Expected)</strong> | 8.04 CGPA</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-1">
                    <span><strong>Class 12th (HSC)</strong> – HSC Board</span>
                    <span><strong>2021–2022</strong> | 79.17%</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-1">
                    <span><strong>Class 10th (SSC)</strong> – SSC Board</span>
                    <span><strong>2019–2020</strong> | 96.00%</span>
                  </div>
                </div>
              </section>

              <section>
                <h4 className="font-bold uppercase tracking-wide border-b border-slate-400 pb-0.5 mb-1.5 text-slate-950">
                  Hackathons &amp; Certifications
                </h4>
                <ul className="list-disc pl-4 space-y-0.5">
                  <li><strong>Top 7 Finalist — Devfusion 4.O, IIT Bombay</strong> (Rank 1 in Round 3)</li>
                  <li><strong>Top 7 Finalist — MIT ADT Hackathon</strong> (FinTech · AI Loan Risk Predictor)</li>
                  <li><strong>Finalist — VIT APEX 2.0</strong> (Top 50 of 2300 teams) &amp; <strong>MIT YOLO Hackathon</strong></li>
                  <li><strong>Certifications:</strong> DSA in Java (ApnaCollege) · IBM Level 1 Badge (Chatbot)</li>
                </ul>
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
