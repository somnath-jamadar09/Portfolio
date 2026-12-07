import React, { useState, useEffect } from 'react';
import {
  Cpu,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Play,
  RefreshCw,
  Lock,
  Sparkles,
  DollarSign,
  Activity,
  X,
} from 'lucide-react';

export default function ArchitectureVisualizer({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('concurrency');
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [simStep, setSimStep] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const architectures = {
    concurrency: {
      title: 'Multi-Vendor Marketplace Concurrency Lock',
      subtitle: 'Zero-Overselling Flash-Sale Engine with Redis Distributed Locks & State Machine',
      badge: 'Distributed Concurrency',
      accent: '#5CC8FF',
      patterns: [
        'Redis SETNX Distributed Lock',
        'Spring @Transactional Isolation',
        'Order State Machine',
        'Cryptographic Webhook Verification',
      ],
      steps: [
        { id: 1, title: '1. Influx of 1,000+ Req', desc: 'Simultaneous checkout HTTP requests hit Spring Boot API Gateway.' },
        { id: 2, title: '2. Redis Distributed Lock', desc: 'Acquires Redis distributed lock (SET item:102:lock EX 5 NX) for atomic stock check.' },
        { id: 3, title: '3. Atomic Inventory Deduction', desc: 'Stock decremented atomically in MySQL under row lock. Duplicates rejected with 409.' },
        { id: 4, title: '4. Razorpay Webhook Sign', desc: 'Payment signature verified. State machine transitions PLACED -> PAID -> CONFIRMED.' },
      ],
      metrics: {
        concurrency: '5,000+ req/sec',
        lockLatency: '< 2ms Redis Lock',
        oversellingRate: '0.00% Defect Rate',
      },
    },
    fintech: {
      title: 'ACID Double-Entry Financial Ledger',
      subtitle: 'Optimistic Locking & P2P Fund Transfer with Immutable Transaction Auditing',
      badge: 'Fintech & Security',
      accent: '#34E58C',
      patterns: [
        'Optimistic Locking (@Version)',
        'Double-Entry Accounting Model',
        'Two-Factor OTP Security',
        'Velocity Fraud Engine',
      ],
      steps: [
        { id: 1, title: '1. P2P Transfer & 2FA Auth', desc: 'Sender initiates transfer verified with JWT + Time-based OTP challenge.' },
        { id: 2, title: '2. Velocity Fraud Check', desc: 'System verifies daily limits, sudden geo-hops, and rapid-fire heuristics.' },
        { id: 3, title: '3. Optimistic Lock Check', desc: 'Executes @Transactional with @Version check and automatic retry on contention.' },
        { id: 4, title: '4. Double-Entry Recording', desc: 'Appends immutable Debit to Source Account and Credit to Destination simultaneously.' },
      ],
      metrics: {
        consistency: 'Strict ACID',
        auditability: '100% Immutable',
        fraudLatency: '< 15ms Rule Check',
      },
    },
    aimicroservice: {
      title: 'AI Resume & Semantic Job-Fit Microservice',
      subtitle: 'Decoupled Spring Boot Orchestrator with Async Workers & Redis Caching',
      badge: 'AI & Microservices',
      accent: '#FFD9A8',
      patterns: [
        'Decoupled Microservice REST/gRPC',
        'Non-blocking @Async Worker Pool',
        'Redis Cache-Aside Pattern',
        'Vector Cosine Similarity',
      ],
      steps: [
        { id: 1, title: '1. Redis Cache Lookup', desc: 'Checks Redis cache for previously parsed resumes to bypass LLM cost & latency.' },
        { id: 2, title: '2. Async AI Microservice', desc: 'Dispatches job via @Async task pool to evaluate against Job Description.' },
        { id: 3, title: '3. Semantic Fit Matrix', desc: 'Calculates skill-gap matrix, keyword match %, and persists parsed profile.' },
      ],
      metrics: {
        cacheHitLatency: '< 10ms (Redis)',
        llmSpeedup: '75% Faster Cache',
        accuracy: 'High Semantic Recall',
      },
    },
  };

  const currentArch = architectures[activeTab];

  const runSimulation = () => {
    if (simulationRunning) return;
    setSimulationRunning(true);
    setSimStep(1);

    const interval = setInterval(() => {
      setSimStep((prev) => {
        if (prev >= currentArch.steps.length) {
          clearInterval(interval);
          setSimulationRunning(false);
          return currentArch.steps.length;
        }
        return prev + 1;
      });
    }, 1050);
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center p-3 sm:p-6 bg-[#05080ee6] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="System Architecture Visualizer"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#080d15] border border-[#1b283a] shadow-[0_30px_90px_rgba(0,0,0,0.85)] p-5 sm:p-8">
        <div
          className="absolute top-0 left-12 right-12 h-[1px]"
          style={{ background: `linear-gradient(90deg, transparent, ${currentArch.accent}, transparent)` }}
        />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#1b283a]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7df0b5] flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5" />
              Interactive Distributed Architecture Visualizer
            </p>
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#f5f8fb] mt-1 tracking-tight">
              Scalable Backend Systems
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-ghost btn-icon"
            aria-label="Close visualizer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* System Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 my-6">
          <button
            type="button"
            onClick={() => { setActiveTab('concurrency'); setSimStep(0); setSimulationRunning(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
              activeTab === 'concurrency'
                ? 'bg-[#5cc8ff22] text-[#5cc8ff] border-[#5cc8ff88]'
                : 'bg-[#0c131e] text-[#9dadbe] border-[#1b283a] hover:text-[#f5f8fb]'
            }`}
          >
            <Lock className="w-4 h-4" />
            <span>Concurrency Lock</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('fintech'); setSimStep(0); setSimulationRunning(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
              activeTab === 'fintech'
                ? 'bg-[#34e58c22] text-[#7df0b5] border-[#34e58c88]'
                : 'bg-[#0c131e] text-[#9dadbe] border-[#1b283a] hover:text-[#f5f8fb]'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Double-Entry Ledger</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveTab('aimicroservice'); setSimStep(0); setSimulationRunning(false); }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
              activeTab === 'aimicroservice'
                ? 'bg-[#ffd9a822] text-[#ffd9a8] border-[#ffd9a888]'
                : 'bg-[#0c131e] text-[#9dadbe] border-[#1b283a] hover:text-[#f5f8fb]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Microservices</span>
          </button>
        </div>

        {/* Active Architecture Panel */}
        <div className="rounded-2xl bg-[#0c131e] border border-[#1b283a] p-5 sm:p-7 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#1b283a]">
            <div>
              <span
                className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border mb-2"
                style={{
                  borderColor: `${currentArch.accent}66`,
                  color: currentArch.accent,
                  backgroundColor: `${currentArch.accent}15`,
                }}
              >
                {currentArch.badge}
              </span>
              <h3 className="text-lg sm:text-2xl font-bold text-[#f5f8fb]">{currentArch.title}</h3>
              <p className="text-xs sm:text-sm text-[#9dadbe] mt-1">{currentArch.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={runSimulation}
              disabled={simulationRunning}
              className={`btn shrink-0 ${simulationRunning ? 'btn-ghost opacity-60' : 'btn-primary'}`}
            >
              {simulationRunning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Step {simStep}/{currentArch.steps.length}</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Simulate Request</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentArch.steps.map((step) => {
              const isCurrent = simStep === step.id;
              const isPast = simStep > step.id;
              return (
                <div
                  key={step.id}
                  className={`p-4 rounded-xl border transition-all duration-300 ${
                    isCurrent
                      ? 'bg-[#34e58c18] border-[#34e58c] shadow-[0_0_24px_rgba(52,229,140,0.2)] scale-[1.02]'
                      : isPast
                      ? 'bg-[#080d15] border-[#34e58c55]'
                      : 'bg-[#080d15] border-[#1b283a]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-mono font-bold text-[#7df0b5]">
                      STEP 0{step.id}
                    </span>
                    {isPast ? (
                      <CheckCircle2 className="w-4 h-4 text-[#34e58c]" />
                    ) : isCurrent ? (
                      <span className="live-dot" />
                    ) : (
                      <Activity className="w-3.5 h-3.5 text-[#56677c]" />
                    )}
                  </div>
                  <h4 className="text-sm font-bold text-[#f5f8fb] mb-1">{step.title}</h4>
                  <p className="text-xs leading-relaxed text-[#9dadbe]">{step.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-5 border-t border-[#1b283a]">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-mono text-[#9dadbe] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#34e58c]" />
                <span>Implemented Patterns</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {currentArch.patterns.map((pattern, idx) => (
                  <span key={idx} className="chip">
                    ✦ {pattern}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-2.5">
              <p className="text-xs font-mono text-[#9dadbe] uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#ffd9a8]" />
                <span>Benchmarks</span>
              </p>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(currentArch.metrics).map(([key, val]) => (
                  <div key={key} className="p-2.5 rounded-xl bg-[#080d15] border border-[#1b283a] text-center">
                    <div className="text-xs font-bold text-[#f5f8fb] font-mono truncate">{val}</div>
                    <div className="text-[10px] text-[#9dadbe] font-mono capitalize truncate mt-0.5">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
