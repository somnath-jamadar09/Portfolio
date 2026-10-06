import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
      color: '#2563EB',
      description: 'Prevents race conditions and inventory overselling when thousands of concurrent buyers attempt to checkout the last available item simultaneously.',
      patterns: ['Redis SETNX Distributed Lock', 'Spring @Transactional Isolation', 'Order State Machine', 'Cryptographic Webhook Verification'],
      steps: [
        { id: 1, title: '1. Influx of 1,000+ Req', desc: 'Simultaneous checkout HTTP requests hit Spring Boot API Gateway.' },
        { id: 2, title: '2. Redis Distributed Lock', desc: 'Acquires Redis distributed lock (SET item:102:lock EX 5 NX) for atomic stock check.' },
        { id: 3, title: '3. Atomic Inventory Deduction', desc: 'Stock decremented atomically in MySQL under row lock. Duplicates rejected with 409 Conflict.' },
        { id: 4, title: '4. Razorpay Webhook Sign', desc: 'Payment signature verified. Order State Machine transitions PLACED -> PAID -> CONFIRMED.' }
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
      color: '#059669',
      description: 'Guarantees zero balance discrepancy during P2P transfers using double-entry bookkeeping, versioned optimistic locking, and velocity fraud checks.',
      patterns: ['Optimistic Locking (@Version)', 'Double-Entry Accounting Model', 'Two-Factor OTP Security', 'Fraud Detection Velocity Engine'],
      steps: [
        { id: 1, title: '1. P2P Transfer & 2FA Auth', desc: 'Sender initiates transfer of ₹5,000. Verified with JWT + Time-based OTP challenge.' },
        { id: 2, title: '2. Velocity Fraud Check', desc: 'System verifies daily limits, sudden geo-hops, and rapid-fire transaction heuristics.' },
        { id: 3, title: '3. Optimistic Lock Check', desc: 'Executes @Transactional with @Version check. If concurrent update occurs, retries gracefully.' },
        { id: 4, title: '4. Double-Entry Recording', desc: 'Appends immutable Debit entry to Source Account and Credit entry to Destination Account simultaneously.' }
      ],
      metrics: {
        consistency: 'Strict ACID',
        auditability: '100% Immutable',
        fraudLatency: '< 15ms Rule Check'
      }
    },
    aimicroservice: {
      title: 'AI Resume & Semantic Job-Fit Microservice',
      subtitle: 'Decoupled Spring Boot Orchestrator with Async Workers & Redis Caching',
      badge: 'AI & Microservices',
      color: '#7C3AED',
      description: 'Orchestrates large language models (Gemini / OpenAI API) for automated resume parsing, skill-gap analysis, and semantic similarity scoring with low latency.',
      patterns: ['Decoupled Microservice REST/gRPC', 'Non-blocking @Async Worker Pool', 'Redis Cache-Aside Pattern', 'Vector Cosine Similarity'],
      steps: [
        { id: 1, title: '1. Redis Cache Lookup', desc: 'Checks Redis cache for previously parsed identical resumes to bypass LLM cost & latency.' },
        { id: 2, title: '2. Async AI Microservice', desc: 'Dispatches job to AI microservice via @Async task pool to evaluate against Job Description.' },
        { id: 3, title: '3. Semantic Fit Matrix', desc: 'Calculates skill-gap matrix, keyword match %, and stores parsed profile in database.' }
      ],
      metrics: {
        cacheHitLatency: '< 10ms (Redis)',
        llmSpeedup: '75% Faster via Cache',
        accuracy: 'High Semantic Recall'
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
        if (prev >= 3) {
          clearInterval(interval);
          setSimulationRunning(false);
          return 3;
        }
        return prev + 1;
      });
    }, 1200);
  };

  return (
    <section id="architecture" className="py-12 sm:py-16 relative overflow-hidden bg-slate-50/60">
      
      {/* Decorative ambient background accents */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-3 mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-semibold shadow-2xs">
            <Cpu className="w-3.5 h-3.5" />
            <span>Interactive Distributed Architecture Visualizer</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How I Architect <span className="text-gradient-primary">Scalable Backend Systems</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            Deep dive into the architectural flow, concurrency handling, and transactional integrity mechanisms built into my flagship systems.
          </p>
        </motion.div>

        {/* System Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setActiveTab('concurrency'); setSimStep(0); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'concurrency'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 border border-blue-600'
                : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 shadow-xs'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Concurrency Lock (E-Commerce)</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setActiveTab('fintech'); setSimStep(0); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'fintech'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/25 border border-emerald-600'
                : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 shadow-xs'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Double-Entry Ledger (Fintech)</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setActiveTab('aimicroservice'); setSimStep(0); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeTab === 'aimicroservice'
                ? 'bg-purple-600 text-white shadow-md shadow-purple-500/25 border border-purple-600'
                : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 shadow-xs'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Microservices Pipeline</span>
          </motion.button>
        </div>

        {/* Visualizer Container Card */}
        <motion.div 
          layout
          className="rounded-2xl bg-white border border-slate-200/90 shadow-xl shadow-slate-100/90 p-6 sm:p-8 relative overflow-hidden"
        >
          {/* Subtle Top Gradient Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
          
          {/* Top Bar of Active Architecture */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase tracking-wider ${
                  activeTab === 'concurrency' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                  activeTab === 'fintech' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                  'bg-purple-50 text-purple-700 border border-purple-200'
                }`}>
                  {currentArch.badge}
                </span>
                <span className="text-xs text-slate-500 font-mono font-medium">Architecture Simulation</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">{currentArch.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">{currentArch.subtitle}</p>
            </div>

            {/* Run Simulation Trigger */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={runSimulation}
              disabled={simulationRunning}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-mono text-xs font-bold shadow-md transition-all shrink-0 ${
                simulationRunning
                  ? 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/25'
              }`}
            >
              {simulationRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-500" />
                  <span>Simulating Step ({simStep}/{currentArch.steps.length})...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Simulate Live Transaction</span>
                </>
              )}
            </motion.button>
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
                      ? 'bg-blue-50/90 border-blue-400 shadow-md scale-[1.03] z-10 ring-2 ring-blue-300/60'
                      : isPast
                      ? 'bg-emerald-50/70 border-emerald-300 text-slate-800 shadow-xs'
                      : 'bg-slate-50/70 border-slate-200 text-slate-700 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-xs font-mono font-bold ${
                      isCurrent ? 'text-blue-700' : isPast ? 'text-emerald-700' : 'text-slate-400'
                    }`}>
                      STEP 0{step.id}
                    </span>

                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : isCurrent ? (
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
                    ) : (
                      <Activity className="w-3.5 h-3.5 text-slate-300" />
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mb-1">{step.title}</h4>
                  <p className="text-xs leading-relaxed text-slate-600 font-medium">{step.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Design Patterns & System Metrics Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-slate-100">
            
            {/* Design Patterns Used */}
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Implemented Enterprise Design Patterns</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {currentArch.patterns.map((pattern, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 border border-slate-200 text-slate-700 shadow-2xs hover:border-slate-300 transition-colors"
                  >
                    ✦ {pattern}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance Telemetry Benchmarks */}
            <div className="lg:col-span-5 space-y-3">
              <div className="text-xs font-mono text-slate-500 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>Architecture Benchmark Highlights</span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {Object.entries(currentArch.metrics).map(([key, val]) => (
                  <div key={key} className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center shadow-2xs">
                    <div className="text-xs font-bold text-slate-900 font-mono truncate">{val}</div>
                    <div className="text-[10px] text-slate-500 font-mono capitalize mt-0.5 font-medium truncate">{key.replace(/([A-Z])/g, ' $1')}</div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default ArchitectureVisualizer;
