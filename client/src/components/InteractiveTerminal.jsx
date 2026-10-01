import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, X, CornerDownLeft } from 'lucide-react';
import { resumeData } from '../data/resumeData';

const InteractiveTerminal = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'system', text: '⚡ Somnath Jamadar Interactive CLI v2.5.0' },
    { type: 'system', text: 'Type "help" to view available commands or try "cat resume", "skills", "projects", "hire".' },
  ]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState([]);
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim().toLowerCase();
    if (!trimmed) return;

    // Add to history
    setCommandHistory(prev => [...prev, cmdStr]);
    setHistoryIndex(-1);

    const newHistory = [...history, { type: 'user', text: `$ ${cmdStr}` }];

    switch (trimmed) {
      case 'help':
        newHistory.push({
          type: 'output',
          text: `
AVAILABLE COMMANDS:
  help               - Display this help manual
  cat resume         - Print complete resume summary
  bio / about        - View background & specialization
  skills             - View top technical skills & tools
  skills --all       - View detailed matrix with proficiency levels
  projects           - List high-impact backend & full-stack projects
  experience         - Show internships at CodSoft & Prodigy Infotech
  education          - View SPPU CGPA & academic milestones
  hackathons         - View MIT ADT, VIT APEX & MIT YOLO finalist info
  certifications     - List DSA in Java & IBM credentials
  contact            - Show direct email, phone, and social handles
  hire               - Quick message to recruiter + call schedule
  clear / cls        - Clear the terminal screen
  exit               - Close the terminal modal
          `
        });
        break;

      case 'cat resume':
      case 'resume':
        newHistory.push({
          type: 'output',
          text: `
========================================================================
SOMNATH JAMADAR - FULL-STACK & BACKEND ENGINEER
Location: Pune, India | Email: jamadarsomnath0930@gmail.com | Phone: +91 9545737051
GitHub: https://github.com/somnath-jamadar09 | LinkedIn: https://www.linkedin.com/in/somnath-jamadar
========================================================================
ACADEMICS:
• BE Computer Engineering @ SPPU (2023-Present) -> CGPA: 8.00+ / 10.0
• Class 12th HSC Board (2021-2022) — Completed
• Class 10th SSC Board (2019-2020) — Completed

CORE EXPERTISE:
• Backend: Core Java, Spring Boot, Spring MVC, Hibernate/JPA, REST APIs, Microservices
• Concurrency: Redis Distributed Locking, Optimistic Locking (@Version), ACID Flows
• Frontend: React.js, Next.js, TailwindCSS, JavaScript ES6+
• Cloud & DevOps: AWS (EC2, S3, Lambda, DynamoDB), Azure AKS, Docker, Linux, CI/CD

PROJECTS:
1. Multi-Vendor Marketplace Backend (Spring Boot, Redis, Razorpay, Concurrency Locks)
2. Hospital Appointment & Patient Record System (Spring Boot, Quartz, Granular AOP)
3. Digital Wallet & Fund Transfer System (Spring Boot, Double-Entry Ledger, 2FA)
4. AI-Powered Resume & Job Matching (Spring Boot, Microservices, Gemini/OpenAI, Redis)

AWARDS & ACHIEVEMENTS:
• TOP 7 Finalist @ MIT ADT Hackathon (Fintech AI Loan Risk Predictor)
• Top 50 Finalist (out of 2300 teams) @ VIT APEX 2.0 (OSINT Rumour Verification)
• Finalist @ MIT YOLO National Hackathon
========================================================================
          `
        });
        break;

      case 'about':
      case 'bio':
        newHistory.push({
          type: 'output',
          text: `${resumeData.profile.bio}\n\nSummary: ${resumeData.profile.summary}`
        });
        break;

      case 'skills':
        newHistory.push({
          type: 'output',
          text: `
PRIMARY SKILL STACK:
• Languages: Java (Core + Advanced), Python, JavaScript (ES6+)
• Backend: Spring Boot, Spring MVC, Hibernate/JPA, REST APIs, FastAPI, Node.js
• Distributed Systems: Concurrency Control, Redis Caching, Microservices, System Design
• Cloud/DevOps: AWS (EC2, Lambda, S3, DynamoDB), Docker, Kubernetes, Linux, Git
• Databases: MySQL, PostgreSQL, MongoDB, Redis
• AI/ML: PyTorch, TensorFlow, Gemini/OpenAI APIs, Pandas, NumPy
          `
        });
        break;

      case 'skills --all':
        newHistory.push({
          type: 'output',
          text: resumeData.skills
            .map(s => `[${s.category.padEnd(22)}] ${s.name.padEnd(30)} | ${s.proficiency}% | Tags: ${Array.isArray(s.tags) ? s.tags.join(', ') : s.tags}`)
            .join('\n')
        });
        break;

      case 'projects':
        newHistory.push({
          type: 'output',
          text: resumeData.projects
            .map((p, idx) => `
[${idx + 1}] ${p.title.toUpperCase()}
    Category : ${p.category}
    Stack    : ${p.tech_stack}
    Summary  : ${p.tagline}
    Repo     : ${p.github_url}
          `).join('\n')
        });
        break;

      case 'experience':
        newHistory.push({
          type: 'output',
          text: resumeData.experiences
            .map(e => `
🏢 ${e.role} @ ${e.company} (${e.duration}) - ${e.location}
   • ${e.description}
   • Skills: ${e.skills_used}
          `).join('\n')
        });
        break;

      case 'education':
        newHistory.push({
          type: 'output',
          text: resumeData.education
            .map(ed => `🎓 ${ed.degree} - ${ed.institution}\n   Duration: ${ed.duration} | Score: ${ed.score}\n   ${ed.details}`)
            .join('\n\n')
        });
        break;

      case 'hackathons':
      case 'achievements':
        newHistory.push({
          type: 'output',
          text: resumeData.achievements
            .map(a => `🏆 ${a.title} [${a.rank_badge}]\n   Event: ${a.event_name}\n   Domain: ${a.domain}\n   Details: ${a.description}`)
            .join('\n\n')
        });
        break;

      case 'certifications':
        newHistory.push({
          type: 'output',
          text: resumeData.certifications
            .map(c => `📜 ${c.title} (Issued by: ${c.issuer})\n   Credential: ${c.badge_name}\n   ${c.description}`)
            .join('\n\n')
        });
        break;

      case 'contact':
        newHistory.push({
          type: 'output',
          text: `
📬 DIRECT CONTACT DETAILS:
• Email     : jamadarsomnath0930@gmail.com
• Phone     : +91 9545737051
• LinkedIn  : https://www.linkedin.com/in/somnath-jamadar
• GitHub    : https://github.com/somnath-jamadar09
• Location  : Pune, Maharashtra, India
          `
        });
        break;

      case 'hire':
        newHistory.push({
          type: 'output',
          text: `
🚀 READY FOR FULL-TIME / SDE INTERN ROLES!
Somnath is ready to build resilient backend microservices, high-throughput distributed systems, and modern web apps for your team.
👉 Drop an email to: jamadarsomnath0930@gmail.com or call +91 9545737051.
          `
        });
        break;

      case 'clear':
      case 'cls':
        setHistory([
          { type: 'system', text: '⚡ Terminal screen cleared. Type "help" for command list.' }
        ]);
        setInput('');
        return;

      case 'exit':
      case 'quit':
        onClose();
        return;

      default:
        newHistory.push({
          type: 'error',
          text: `zsh: command not found: "${trimmed}". Type "help" for a list of available commands.`
        });
        break;
    }

    setHistory(newHistory);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInput(commandHistory[commandHistory.length - 1 - nextIndex]);
        }
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInput(commandHistory[commandHistory.length - 1 - nextIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl h-[88vh] max-h-[560px] bg-[#141619] border border-[#2D313A] rounded-2xl shadow-2xl flex flex-col overflow-hidden font-mono text-xs sm:text-sm">
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#1C1F24] border-b border-[#2D313A] select-none">
          <div className="flex items-center gap-2">
            <div 
              onClick={onClose} 
              className="w-3 h-3 rounded-full bg-red-500 hover:opacity-80 cursor-pointer flex items-center justify-center text-[8px] text-red-950 font-bold"
              title="Close"
            >
              &times;
            </div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs text-[#EAE6DE] font-semibold flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-[#EAE6DE]" />
              somnath@developer-box: ~ (zsh)
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Quick command pills */}
            <div className="hidden md:flex items-center gap-1 text-[11px]">
              {['cat resume', 'skills', 'projects', 'hire', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => handleCommand(cmd)}
                  className="px-2 py-0.5 rounded bg-[#2D313A] text-[#F7F5F0] border border-[#3D424E] hover:bg-[#3D424E] transition-colors"
                >
                  {cmd}
                </button>
              ))}
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-md text-[#8E887B] hover:text-white hover:bg-[#2D313A] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Output Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-2 text-[#EAE6DE] leading-relaxed font-mono">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1">
              {item.type === 'user' && (
                <div className="text-white font-semibold">{item.text}</div>
              )}
              {item.type === 'system' && (
                <div className="text-emerald-400 font-medium">{item.text}</div>
              )}
              {item.type === 'error' && (
                <div className="text-red-400 font-medium">{item.text}</div>
              )}
              {item.type === 'output' && (
                <pre className="text-[#DDD7CD] whitespace-pre-wrap font-mono text-xs sm:text-xs bg-[#0B0C0E]/50 p-2.5 rounded-lg border border-[#24272E] overflow-x-auto">
                  {item.text}
                </pre>
              )}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Terminal Input Prompt */}
        <div className="px-4 py-3 bg-[#1C1F24] border-t border-[#2D313A] flex items-center gap-2">
          <span className="text-[#EAE6DE] font-bold select-none">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type 'help', 'cat resume', 'projects', 'hire'..."
            className="flex-1 bg-transparent text-[#F7F5F0] placeholder-[#6B7280] focus:outline-none font-mono text-xs sm:text-sm"
          />
          <button
            onClick={() => handleCommand(input)}
            className="p-1.5 rounded-lg bg-[#2D313A] hover:bg-[#3D424E] text-[#F7F5F0] transition-colors"
            title="Execute (Enter)"
          >
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};

export default InteractiveTerminal;
