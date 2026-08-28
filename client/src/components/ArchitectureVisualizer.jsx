import React, { useState } from 'react';
import { 
  Layers, 
  Cpu, 
  Database, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  Play, 
  RefreshCw, 
  ArrowRight, 
  Lock, 
  Server, 
  Sparkles, 
  DollarSign, 
  Activity 
} from 'lucide-react';

const ArchitectureVisualizer = () => {
  const [activeTab, setActiveTab] = useState('concurrency');
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simStep, setSimStep] = useState(0);

  const architectures = {
    concurrency: {
      title: 'Multi-Vendor Marketplace Concurrency Lock',
      subtitle: 'Zero-Overselling Flash-Sale Engine with Redis Distributed Locks & State Machine',
      badge: 'Distributed Concurrency',
      color: 'cyan',
      description: 'Prevents race conditions and inventory overselling when thousands of concurrent buyers attempt to checkout the last available item simultaneously.',
      patterns: ['Redis SETNX Distributed Lock', 'Spring @Transactional Isolation', 'Order State Machine', 'Cryptographic Webhook Verification'],
      steps: [
        { id: 1, title: '1. Concurrent Requests Influx', desc: '1,000+ simultaneous checkout HTTP requests hit Spring Boot API Gateway.' },
        { id: 2, title: '2. Redis Distributed Lock', desc: 'Spring Boot acquires Redis distributed lock (`SET item:102:lock EX 5 NX`) for atomic stock check.' },
        { id: 3, title: '3. Atomic Inventory Deduction', desc: 'Stock decremented atomically in MySQL under row-level lock. Duplicate requests safely rejected with 409 Conflict.' },
        { id: 4, title: '4. Razorpay Webhook Confirmation', desc: 'Payment signature verified. Order State Machine transitions from PLACED -> PAID -> CONFIRMED.' }
      ],
      metrics: {
        concurrency: '5,000+ req/sec',
        lockLatency: '< 2ms Redis Lock',
        oversellingRate: '0.00% Defect Rate'
      }
    },
    fintech: {
      title: 'ACID Double-Entry Financial Ledger',
      subtitle: 'Optimistic Locking & P2P Fund Transfer with Immutable Transaction Auditing',
      badge: 'Fintech & Security',
      color: 'emerald',
      description: 'Guarantees zero balance discrepancy during P2P transfers using double-entry bookkeeping, versioned optimistic locking, and velocity fraud checks.',
      patterns: ['Optimistic Locking (@Version)', 'Double-Entry Accounting Model', 'Two-Factor OTP Security', 'Fraud Detection Velocity Engine'],
      steps: [
        { id: 1, title: '1. P2P Transfer & 2FA Auth', desc: 'Sender initiates transfer of ₹5,000. Verified with JWT + Time-based OTP challenge.' },
        { id: 2, title: '2. Velocity Fraud Check', desc: 'System verifies daily limits, sudden geo-hops, and rapid-fire transaction heuristics.' },
        { id: 3, title: '3. Optimistic Lock Check', desc: 'Executes `@Transactional` with `@Version` check. If concurrent update occurs, retries gracefully without data corruption.' },
        { id: 4, title: '4. Double-Entry Recording', desc: 'Appends immutable Debit entry to Source Account and Credit entry to Destination Account simultaneously.' }
      ],
      metrics: {
        consistency: 'Strict ACID Compliance',
        auditability: '100% Immutable Ledger',
        fraudLatency: '< 15ms Rule Check'
      }
    },
    aimicroservice: {
      title: 'AI Resume & Semantic Job-Fit Microservice',
      subtitle: 'Decoupled Spring Boot Orchestrator with Async Workers & Redis Caching',
      badge: 'AI & Microservices',
      color: 'purple',
      description: 'Orchestrates large language models (Gemini / OpenAI API) for automated resume parsing, skill-gap analysis, and semantic similarity scoring with low latency.',
      patterns: ['Decoupled Microservice REST/gRPC', 'Non-blocking @Async Worker Pool', 'Redis Cache-Aside Pattern', 'Vector Cosine Similarity'],
      steps: [
        { id: 1, title: '1. Resume PDF Upload', desc: 'Candidate uploads resume. Spring Boot extracts text and creates content hash signature.' },
        { id: 2, title: '2. Redis Cache Lookup', desc: 'Checks Redis cache for previously parsed identical resumes to bypass LLM cost & latency.' },
        { id: 3, title: '3. Async AI Microservice Dispatch', desc: 'Dispatches job to AI microservice via `@Async` task pool to evaluate against Job Description.' },
        { id: 4, title: '4. Semantic Fit Matrix Generated', desc: 'Calculates skill-gap matrix, keyword match %, and stores parsed profile in database.' }
      ],
      metrics: {
        cacheHitLatency: '< 10ms (Redis)',
        llmLatencyReduction: '75% Faster via Cache',
        parsingAccuracy: 'High Semantic Recall'
      }
    }
  };

  const currentArch = architectures[activeTab];

  const runSimulation = () => {
    if (simulationRunning) return;
    setSimulationRunning(true);
    setSimStep(1);

    const interval = setInterval(() => {
      setSimStep((prev) => {
        if (prev >= 4) {
          clearInterval(interval);
          setSimulationRunning(false);
          return 4;
        }
        return prev + 1;
      });
    }, 1400);
  };

  return (
    <section id="architecture" className="py-24 relative overflow-hidden">
      
      {/* Background Decorative Grids */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 -left-48 w-96 h-96 bg-sky-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-mono font-semibold">
            <Cpu className="w-3.5 h-3.5 text-sky-600" />
            <span>Interactive System Architectures</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            How I Design <span className="bg-gradient-to-r from-slate-900 via-sky-700 to-indigo-800 bg-clip-text text-transparent">Scalable Backend Systems</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Deep dive into the architectural flow, concurrency handling, and transactional integrity mechanisms built into my flagship systems.
          </p>
        </div>

        {/* System Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <button
            onClick={() => { setActiveTab('concurrency'); setSimStep(0); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'concurrency'
                ? 'bg-slate-900 text-white shadow-solid-dark border border-slate-900'
                : 'bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-50 border border-slate-200 shadow-xs'
            }`}
          >
            <Lock className={`w-4 h-4 ${activeTab === 'concurrency' ? 'text-sky-300' : 'text-sky-600'}`} />
            <span>Concurrency Lock (E-Commerce)</span>
          </button>

          <button
            onClick={() => { setActiveTab('fintech'); setSimStep(0); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'fintech'
                ? 'bg-slate-900 text-white shadow-solid-dark border border-slate-900'
                : 'bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-50 border border-slate-200 shadow-xs'
            }`}
          >
            <DollarSign className={`w-4 h-4 ${activeTab === 'fintech' ? 'text-emerald-300' : 'text-emerald-600'}`} />
            <span>Double-Entry Ledger (Fintech)</span>
          </button>

          <button
            onClick={() => { setActiveTab('aimicroservice'); setSimStep(0); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'aimicroservice'
                ? 'bg-slate-900 text-white shadow-solid-dark border border-slate-900'
                : 'bg-white text-slate-700 hover:text-slate-950 hover:bg-slate-50 border border-slate-200 shadow-xs'
            }`}
          >
            <Sparkles className={`w-4 h-4 ${activeTab === 'aimicroservice' ? 'text-indigo-300' : 'text-indigo-600'}`} />
            <span>AI Microservices Pipeline</span>
          </button>
        </div>

        {/* Visualizer Container Card */}
        <div className="rounded-2xl bg-white/90 border border-slate-200/90 shadow-xl backdrop-blur-xl p-6 sm:p-8">
          
          {/* Top Bar of Active Architecture */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase tracking-wider ${
                  activeTab === 'concurrency' ? 'bg-sky-50 text-sky-800 border border-sky-200' :
                  activeTab === 'fintech' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' :
                  'bg-indigo-50 text-indigo-800 border border-indigo-200'
                }`}>
                  {currentArch.badge}
                </span>
                <span className="text-xs text-slate-500 font-mono font-medium">Architecture Breakdown</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{currentArch.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">{currentArch.subtitle}</p>
            </div>

            {/* Run Simulation Trigger */}
            <button
              onClick={runSimulation}
              disabled={simulationRunning}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold shadow-md transition-all ${
                simulationRunning
                  ? 'bg-slate-100 text-slate-500 border border-slate-300 cursor-not-allowed'
                  : 'bg-slate-900 hover:bg-slate-800 text-white shadow-solid-dark hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {simulationRunning ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-400" />
                  <span>Simulating Flow ({simStep}/4)...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-sky-300 fill-sky-300" />
                  <span>Run Step Simulation</span>
                </>
              )}
            </button>
          </div>

          {/* Interactive Flow Step Nodes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
            {currentArch.steps.map((step) => {
              const isCurrent = simStep === step.id;
              const isPast = simStep > step.id;

              return (
                <div
                  key={step.id}
                  className={`p-4 rounded-xl border transition-all duration-300 relative ${
                    isCurrent
                      ? 'bg-sky-50/80 border-sky-400 shadow-md scale-[1.03] z-10 ring-2 ring-sky-200'
                      : isPast
                      ? 'bg-emerald-50/50 border-emerald-300 text-slate-800 shadow-xs'
                      : 'bg-slate-50/70 border-slate-200/80 text-slate-600 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-mono font-bold ${
                      isCurrent ? 'text-sky-800' : isPast ? 'text-emerald-700' : 'text-slate-500'
                    }`}>
                      STEP 0{step.id}
                    </span>

                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : isCurrent ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-ping" />
                    ) : (
                      <Activity className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mb-1.5">{step.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-600 font-medium">{step.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Design Patterns & System Metrics Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-slate-100">
            
            {/* Design Patterns Used */}
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-mono text-slate-700 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-600" />
                <span>Implemented Enterprise Design Patterns</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {currentArch.patterns.map((pattern, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 border border-slate-200 text-slate-800 shadow-xs"
                  >
                    ✦ {pattern}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance Telemetry Benchmarks */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-mono text-slate-700 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span>Architecture Benchmark Highlights</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {Object.entries(currentArch.metrics).map(([key, val]) => (
                  <div key={key} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-center shadow-xs">
                    <div className="text-xs font-bold text-slate-900 font-mono">{val}</div>
                    <div className="text-[10px] text-slate-500 font-mono capitalize mt-0.5 font-medium">{key.replace(/([A-Z])/g, ' $1')}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ArchitectureVisualizer;
