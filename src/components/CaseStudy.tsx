import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface CaseStudyData {
  title: string;
  context: string;
  problem: string[];
  architecture: {
    component: string;
    description: string;
  }[];
  decisions: {
    choice: string;
    rationale: string;
  }[];
  outcome: string[];
}

const CASE_STUDY: CaseStudyData = {
  title: 'Microservices Migration: Monolith → Distributed System',
  context: 'Led the architectural redesign of a legacy monolith serving 2M+ users, experiencing scaling bottlenecks and deployment friction.',
  problem: [
    'Single point of failure causing system-wide outages',
    'Deployment cycles taking 2-3 hours with high rollback rates',
    'Database queries timing out under peak load (5k+ req/s)',
    'Tight coupling preventing independent team velocity',
  ],
  architecture: [
    {
      component: 'API Gateway',
      description: 'Next.js edge functions for routing and rate limiting',
    },
    {
      component: 'Auth Service',
      description: 'Standalone authentication with JWT + Redis session store',
    },
    {
      component: 'Data Layer',
      description: 'PostgreSQL (primary) + Redis (cache) + event streaming',
    },
    {
      component: 'Client',
      description: 'React SPA with optimistic updates and real-time sync',
    },
  ],
  decisions: [
    {
      choice: 'Incremental migration via strangler pattern',
      rationale: 'Zero downtime requirement; phased rollout reduced risk',
    },
    {
      choice: 'Event-driven architecture for service communication',
      rationale: 'Decoupled services; improved fault tolerance and scalability',
    },
    {
      choice: 'PostgreSQL over MongoDB',
      rationale: 'Strong consistency needs; complex relational queries',
    },
  ],
  outcome: [
    'Reduced deployment time from 2h → 8min',
    'Cut API response time by 65% (p95: 1200ms → 420ms)',
    'Achieved 99.95% uptime over 6 months',
    'Enabled 3 teams to deploy independently',
  ],
};

export function CaseStudy() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <motion.h2 
            className="mb-2 font-mono text-2xl text-[#e8e8e8]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            System Architecture
          </motion.h2>
          <motion.div 
            className="h-[1px] bg-[#00e6ff]"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <motion.div 
          className="border border-[#1a1a1a] bg-[#0f0f0f]"
          whileHover={{ borderColor: '#00e6ff30' }}
        >
          {/* Header - Always visible */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex w-full items-center justify-between p-6 text-left transition-colors hover:bg-[#141414]"
          >
            <div>
              <motion.div 
                className="mb-2 font-mono text-sm text-[#00e6ff]"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                CASE_STUDY_01
              </motion.div>
              <h3 className="mb-2 text-lg text-[#e8e8e8]">
                {CASE_STUDY.title}
              </h3>
              <p className="text-sm text-[#b8b8b8]">{CASE_STUDY.context}</p>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="text-[#666]" size={24} />
            </motion.div>
          </button>

          {/* Expandable content */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-8 border-t border-[#1a1a1a] p-6">
                  {/* Problem */}
                  <Section title="Problem Space">
                    <ul className="space-y-2">
                      {CASE_STUDY.problem.map((item, i) => (
                        <motion.li 
                          key={i} 
                          className="flex gap-3 text-sm text-[#b8b8b8]"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ x: 4 }}
                        >
                          <span className="text-[#00e6ff]">▹</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </Section>

                  {/* Architecture */}
                  <Section title="System Components">
                    <div className="grid gap-4 md:grid-cols-2">
                      {CASE_STUDY.architecture.map((item, i) => (
                        <motion.div
                          key={i}
                          className="border-l-2 border-[#1a1a1a] pl-4 hover:border-[#00e6ff]"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ x: 4 }}
                        >
                          <div className="mb-1 font-mono text-sm text-[#e8e8e8]">
                            {item.component}
                          </div>
                          <div className="text-xs text-[#888]">
                            {item.description}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Section>

                  {/* Technical Decisions */}
                  <Section title="Key Decisions">
                    <div className="space-y-4">
                      {CASE_STUDY.decisions.map((item, i) => (
                        <motion.div 
                          key={i} 
                          className="border-l-2 border-[#1a1a1a] pl-4"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ borderColor: '#00e6ff', x: 4 }}
                        >
                          <div className="mb-1 text-sm text-[#e8e8e8]">
                            {item.choice}
                          </div>
                          <div className="text-xs text-[#888]">
                            → {item.rationale}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </Section>

                  {/* Outcome */}
                  <Section title="Impact">
                    <ul className="grid gap-2 md:grid-cols-2">
                      {CASE_STUDY.outcome.map((item, i) => (
                        <motion.li 
                          key={i} 
                          className="flex gap-3 text-sm text-[#00e6ff]"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.1 }}
                          whileHover={{ scale: 1.05, x: 4 }}
                        >
                          <span>✓</span>
                          <span>{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </Section>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <motion.h4 
        className="mb-3 font-mono text-sm text-[#00e6ff]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {title}
      </motion.h4>
      {children}
    </div>
  );
}