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
    // duration: '1 yr 5 mos',
    outcomes: [
      'Day job: building production web apps as a software engineer in Bengaluru—mostly React, Next.js, Node.js and TypeScript.',
      'Built AI-powered features that actually search through heaps of data using RAG, embeddings and a couple of agents talking to each other.',
      'Shipped chatbots that answer from real docs instead of making things up. A lot of tuning, but the answers finally felt trustworthy.',
      'Took a full-stack product from “what are we building?” to “it’s live” — architecture, code, deploys and rollout.',
      'Helped move a big legacy backend onto a  new modern stack.',
      'Put together frontends in React/Next with a sensible component system so we weren’t copy‑pasting UI for every new screen.',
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
      className="group relative border-l-2 border-[#1a1a1a] pl-8 transition-colors hover:border-[#00e6ff]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Timeline dot */}
      <motion.div
        className="absolute left-[-5px] top-0 h-2 w-2 rounded-full bg-[#333] transition-colors group-hover:bg-[#00e6ff]"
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
      <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <div className="font-mono text-xs text-[#666]">{entry.timestamp}</div>
        <motion.div
          className="text-lg text-[#e8e8e8]"
          animate={{ color: isHovered ? '#00e6ff' : '#e8e8e8' }}
        >
          {entry.company}
        </motion.div>
        <div className="text-[#b8b8b8]">• {entry.role}</div>
        <div className="font-mono text-xs text-[#666]">({entry.duration})</div>
      </div>

      {/* Outcomes */}
      <div className="space-y-2">
        {entry.outcomes.map((outcome, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 + i * 0.05 }}
            className="flex gap-3 text-sm text-[#b8b8b8]"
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
