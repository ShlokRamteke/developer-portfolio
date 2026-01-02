import React, { useState } from 'react';
import { motion } from 'motion/react';

interface LogEntry {
  timestamp: string;
  company: string;
  role: string;
  duration: string;
  outcomes: string[];
}

const EXECUTION_LOG: LogEntry[] = [
  {
    timestamp: '2024-Present',
    company: 'Pepper Square',
    role: 'MERN Stack Developer',
    duration: 'Ongoing',
    outcomes: [
      'Architected and developed AI-driven systems using FAISS, ChromaDB, and multi-agent RAG workflows for large-scale semantic search and domain-specific analysis',
      'Built LLM-powered chatbots handling large document volumes through optimized chunking, context routing, and multi-agent coordination',
      'Spearheaded migration of core backend services from .NET to NestJS, improving development velocity and performance',
      'Created scalable frontend systems using React, Next.js, Zustand, and Redux with atomic design principles',
      'Integrated secure enterprise payment gateways (Billdesk, CCavenue) for apps with 10,000+ monthly users',
      'Independently built end-to-end products from architecture to production deployment',
      'Led engineering team through agile cycles, driving architecture discussions and code reviews',
    ],
  },
];

export function ExecutionLog() {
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
            Execution Log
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
