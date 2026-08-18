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
    timestamp: 'May 2026 — Present',
    company: 'Autodesk',
    role: 'Software Engineer',
    outcomes: [
      'Worked on AI-powered internal tools using LLMs, AI agents, RAG, React, Django, OpenSearch, and MongoDB, enabling contextual insights from internal documents and multiple data sources.',
      'Supported QA and engineering workflows through AI-driven automation for test management, integrations, documentation, and workflow orchestration.',
      'Worked with Playwright, Python, TypeScript, Jenkins, Git, and AWS across automation, CI/CD, and internal engineering platforms.',
    ],
  },
  {
    timestamp: 'Sep 2024 — Jan 2026',
    company: 'Pepper Square',
    role: 'Software Engineer II',
    // duration: '1 yr 5 mos',
    outcomes: [
      'Day job: building production web apps/websites as a software engineer, mostly React, Next.js, Node.js, TypeScript and CRMs.',
      'Built production AI app features across current patterns: advanced RAG retrieval, agentic workflows, and evaluation/guardrail loops for safer and more reliable outputs.',
      'Worked on chatbots that answer from real docs instead of making things up, with a lot of tuning across retrieval and prompting.',
      'Took a full-stack product from “what are we building?” to “it’s live” — architecture, code, deploys and rollout.',
      'Helped move a big legacy backend onto a  new modern stack.',
      'Put together frontends in React/Next with a sensible component system so we weren’t genrating UI for every new screen.',
      'Hooked up payments for apps with real users and real money on the line; callbacks, retries and weird edge cases included.',
    ],
  },
];

export function ExecutionLog() {
  return (
    <section id="experience" className="border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20">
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
            className="flex gap-3 rounded border border-transparent px-1 py-1 text-sm leading-6 text-[#c3c3c3] transition-colors group-hover:border-[#1a1a1a] md:text-[15px]"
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
