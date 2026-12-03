import React, { useState } from 'react';
import { Briefcase, ArrowRight } from 'lucide-react';
import { SpatialTiltCard } from './SpatialTiltCard';

interface LogEntry {
  timestamp: string;
  company: string;
  role: string;
  summary: string;
  current?: boolean;
  outcomes: string[];
}

const EXECUTION_LOG: LogEntry[] = [
  {
    timestamp: 'May 2026 — Present',
    company: 'Autodesk',
    role: 'Software Engineer',
    current: true,
    summary:
      'Building GenAI developer tools, RAG & semantic search, and cross-platform CI/CD automation across browser, API, macOS, and Windows.',
    outcomes: [
      'Shipped AI-powered internal tools using GenAI, LLMs, autonomous agents, RAG, and semantic search on top of React, Django, OpenSearch, MongoDB, and Python.',
      'Put LLMs and AI agents to work across QA and engineering workflows — automating test management, docs, knowledge retrieval, and multi-step orchestration.',
      'Wired AI services directly into testing frameworks and CI/CD pipelines so multi-platform engineering workflows stay fast and connected.',
      'Built and maintained STLC tooling and automated test pipelines with Jenkins, Git, AWS, and Python spanning browser, API, macOS, and Windows targets.',
    ],
  },
  {
    timestamp: 'Sep 2024 — Jan 2026',
    company: 'Pepper Square',
    role: 'Software Engineer II',
    summary:
      'Production web platforms, advanced RAG pipelines, agentic workflows, zero-downtime cloud migrations, and resilient payment rails.',
    outcomes: [
      'Shipped production web platforms with React, Next.js, Node.js, TypeScript, and CRM integrations built to scale.',
      'Built real-world AI features powered by advanced RAG retrieval pipelines, agentic workflows, and automated eval & guardrail loops.',
      'Crafted enterprise document-grounded AI chatbots tuned for tight retrieval precision and fast, reliable responses.',
      'Owned the full product lifecycle end-to-end — from architecture whiteboarding to deployment, monitoring, and production rollout.',
      'Untangled legacy backend systems and migrated them to cloud microservices with zero downtime.',
      'Built modular React & Next.js component systems that noticeably sped up how fast the team shipped UI.',
      'Wired up high-reliability payment gateways and webhook pipelines with resilient retry logic for real-time financial transactions.',
    ],
  },
];

interface ExecutionLogProps {
  motionEnabled?: boolean;
  inFlight?: boolean;
}

export function ExecutionLog({
  motionEnabled = true,
  inFlight = false,
}: ExecutionLogProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeOutcome, setActiveOutcome] = useState<number | null>(null);

  if (inFlight) {
    const selected = EXECUTION_LOG[selectedIdx] || EXECUTION_LOG[0];
    return (
      <section
        id="experience"
        data-section="experience"
        tabIndex={-1}
        className="section-band scroll-mt-20 px-6 py-5 focus:outline-none md:px-12 lg:px-16"
      >
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display-3d text-3xl font-bold text-[#f2f5fa] md:text-4xl">
                Engineering Experience
              </h2>
              <div className="section-heading-rule mt-3" />
            </div>
            <span className="font-mono-tech text-xs text-[#9aa4b8]">
              {EXECUTION_LOG.length} roles · select to inspect outcomes
            </span>
          </div>

          <SpatialTiltCard disabled={!motionEnabled} maxTiltDeg={2.5} className="rounded-lg p-6 md:p-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Role Selector Stack */}
              <div
                className="flex flex-col gap-3 lg:col-span-4 lg:border-r lg:pr-7"
                style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
                role="tablist"
                aria-label="Engineering experience roles"
              >
                {EXECUTION_LOG.map((entry, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={entry.company}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => {
                        setSelectedIdx(idx);
                        setActiveOutcome(null);
                      }}
                      className="rounded-md border p-4 text-left transition-all"
                      style={{
                        borderColor: isSelected
                          ? 'rgba(255, 126, 54, 0.6)'
                          : 'rgba(232, 238, 250, 0.09)',
                        backgroundColor: isSelected
                          ? 'rgba(255, 126, 54, 0.1)'
                          : 'rgba(6, 7, 11, 0.45)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 font-mono-tech text-xs"
                          style={{ color: entry.current ? '#34d399' : '#62b6ff' }}
                        >
                          <Briefcase className="h-3 w-3" />
                          <span>{entry.timestamp}</span>
                        </span>
                      </div>
                      <h3 className="mt-2 font-display-3d text-xl font-bold text-[#f2f5fa]">
                        {entry.company}
                      </h3>
                      <div className="mt-0.5 font-mono-tech text-xs text-[#ff7e36]">
                        {entry.role}
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#b4bfd4]">
                        {entry.summary}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Right Selected Role Outcomes */}
              <div className="lg:col-span-8">
                <div className="mb-3 flex items-center justify-between font-mono-tech text-xs text-[#9aa4b8]">
                  <span>
                    {selected.company} · {selected.role}
                  </span>
                  <span>{selected.outcomes.length} key outcomes</span>
                </div>
                <div className="space-y-2.5">
                  {selected.outcomes.map((outcome, i) => {
                    const highlighted = activeOutcome === i;
                    return (
                      <div
                        key={i}
                        onMouseEnter={() => setActiveOutcome(i)}
                        onMouseLeave={() => setActiveOutcome(null)}
                        className="flex items-start gap-3 rounded-md border px-3.5 py-2.5 transition-colors"
                        style={{
                          borderColor: highlighted
                            ? 'rgba(255, 126, 54, 0.45)'
                            : 'rgba(232, 238, 250, 0.08)',
                          backgroundColor: highlighted
                            ? 'rgba(255, 126, 54, 0.08)'
                            : 'rgba(6, 7, 11, 0.48)',
                        }}
                      >
                        <ArrowRight
                          className="mt-1 h-3.5 w-3.5 flex-shrink-0 transition-transform"
                          style={{
                            color: highlighted ? '#ff7e36' : '#62b6ff',
                            transform: highlighted ? 'translateX(3px)' : 'none',
                          }}
                        />
                        <span className="text-sm leading-6 text-[#e2e8f5]">{outcome}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </SpatialTiltCard>
        </div>
      </section>
    );
  }

  return (
    <section
      id="experience"
      data-section="experience"
      className="section-band scroll-mt-20 px-6 py-24 md:px-12 lg:px-16"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12">
          <h2 className="font-display-3d text-3xl font-bold text-[#f2f5fa] md:text-4xl">
            Engineering Experience
          </h2>
          <div className="section-heading-rule mt-3" />
        </div>

        <div className="space-y-8">
          {EXECUTION_LOG.map((entry, entryIdx) => (
            <div
              key={`${entry.company}-${entry.timestamp}`}
              className="scroll-elevation-reveal"
            >
              <SpatialTiltCard disabled={!motionEnabled} maxTiltDeg={2.5} className="rounded-lg p-6 md:p-9">
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Left Role & Metadata Column */}
                  <div
                    className="lg:col-span-4 lg:border-r lg:pr-8"
                    style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
                  >
                    <div
                      className="inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono-tech text-xs"
                      style={{
                        borderColor: entry.current
                          ? 'rgba(52, 211, 153, 0.38)'
                          : 'rgba(98, 182, 255, 0.35)',
                        backgroundColor: entry.current
                          ? 'rgba(52, 211, 153, 0.1)'
                          : 'rgba(98, 182, 255, 0.08)',
                        color: entry.current ? '#34d399' : '#62b6ff',
                      }}
                    >
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{entry.timestamp}</span>
                    </div>

                    <h3 className="mt-4 font-display-3d text-2xl font-bold text-[#f2f5fa] md:text-3xl">
                      {entry.company}
                    </h3>
                    <div className="mt-1.5 font-mono-tech text-sm text-[#ff7e36]">
                      {entry.role}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#b4bfd4]">
                      {entry.summary}
                    </p>
                  </div>

                  {/* Right Engineering Outcomes */}
                  <div className="lg:col-span-8">
                    <div className="space-y-2.5">
                      {entry.outcomes.map((outcome, i) => {
                        const key = entryIdx * 100 + i;
                        const highlighted = activeOutcome === key;
                        return (
                          <div
                            key={i}
                            onMouseEnter={() => setActiveOutcome(key)}
                            onMouseLeave={() => setActiveOutcome(null)}
                            className="flex items-start gap-3 rounded-md border px-3.5 py-2.5 transition-colors"
                            style={{
                              borderColor: highlighted
                                ? 'rgba(255, 126, 54, 0.45)'
                                : 'rgba(232, 238, 250, 0.08)',
                              backgroundColor: highlighted
                                ? 'rgba(255, 126, 54, 0.08)'
                                : 'rgba(6, 7, 11, 0.48)',
                            }}
                          >
                            <ArrowRight
                              className="mt-1 h-3.5 w-3.5 flex-shrink-0 transition-transform"
                              style={{
                                color: highlighted ? '#ff7e36' : '#62b6ff',
                                transform: highlighted ? 'translateX(3px)' : 'none',
                              }}
                            />
                            <span className="text-sm leading-6 text-[#e2e8f5]">{outcome}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </SpatialTiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
