import React, { useState } from 'react';
import { motion } from 'motion/react';

interface LogEntry {
  timestamp: string;
  company: string;
  role: string;
  duration?: string;
  outcomes: string[];
}

const EXECUTION_LOG: LogEntry[] = [
  {
    timestamp: 'Sep 2024 — Jan 2026',
    company: 'Pepper Square',
    role: 'Software Engineer II',
    outcomes: [
      'Engineered production web applications and scalable platforms utilizing React, Next.js, Node.js, TypeScript, and CRM systems.',
      'Built production AI features across advanced RAG retrieval pipelines, agentic workflows, and automated evaluation/guardrail loops.',
      'Developed enterprise document-grounded AI chatbots with high retrieval precision and prompt optimization.',
      'Led end-to-end full-stack lifecycle from architectural design to deployment, production monitoring, and rollout.',
      'Migrated legacy backend infrastructure to modern cloud microservices with zero downtime.',
      'Designed unified modular frontend component systems in React and Next.js, reducing UI delivery cycle times.',
      'Integrated mission-critical payment gateways and webhook pipelines handling real-time financial transactions with resilient retry logic.',
    ],
  },
];

export function ExecutionLog() {
  return (
    <section id="experience" className="scroll-mt-16 border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <motion.h2
            className="mb-2 font-mono text-2xl text-[#e8e8e8]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Experience
          </motion.h2>
          <motion.div
            className="h-[1px] bg-[#00e6ff]"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <div className="space-y-8">
          {EXECUTION_LOG.map((entry, index) => (
            <motion.div
              key={`${entry.company}-${entry.timestamp}`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <LogEntryComponent entry={entry} index={index} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LogEntryComponent({ entry, index }: { entry: LogEntry; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="group relative overflow-hidden border border-[#1f1f1f] bg-[#0d0d0d] p-6 pl-10 transition-colors duration-300 hover:border-[#00e6ff]/60 md:p-8 md:pl-12"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -2 }}
    >
      <div className="pointer-events-none absolute left-0 top-0 h-full w-[2px] bg-[#00e6ff]/70" />

      {/* Timeline dot */}
      <motion.div
        className="absolute left-[-6px] top-9 h-3 w-3 rounded-full bg-[#333] transition-colors group-hover:bg-[#00e6ff]"
        animate={{
          boxShadow: isHovered
            ? ['0 0 0 0 rgba(0, 230, 255, 0.7)', '0 0 0 8px rgba(0, 230, 255, 0)']
            : 'none',
        }}
        transition={{
          duration: 1.5,
          repeat: isHovered ? Infinity : 0,
        }}
      />

      {/* Header */}
      <div className="mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <div className="rounded border border-[#2b2b2b] bg-[#111] px-2 py-1 font-mono text-xs text-[#8f8f8f]">
          {entry.timestamp}
        </div>
        <motion.div
          className="text-xl font-semibold text-[#f0f0f0] md:text-2xl"
          animate={{ color: isHovered ? '#00e6ff' : '#e8e8e8' }}
        >
          {entry.company}
        </motion.div>
        <div className="text-sm text-[#c7c7c7] md:text-base">• {entry.role}</div>
        {/* <div className="font-mono text-xs text-[#666]">({entry.duration})</div> */}
      </div>

      {/* Outcomes */}
      <div className="space-y-3">
        {entry.outcomes.map((outcome, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + i * 0.05 }}
            className="flex gap-3 rounded border border-transparent px-1 py-1 text-sm leading-6 text-[#b8b8b8] transition-colors group-hover:border-[#1a1a1a]"
            whileHover={{ x: 4 }}
          >
            <motion.span
              className="mt-1 text-[#00e6ff]"
              animate={{ scale: isHovered ? [1, 1.2, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              ▹
            </motion.span>
            <span>{outcome}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
