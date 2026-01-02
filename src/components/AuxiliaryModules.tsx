import React, { useState } from 'react';
import { motion } from 'motion/react';

interface Module {
  category: string;
  items: {
    title: string;
    description: string;
  }[];
}

const MODULES: Module[] = [
  {
    category: 'Education',
    items: [
      {
        title: 'Master of Technology',
        description: 'Indian Institute of Technology, Kharagpur (2022-2024)',
      },
      {
        title: 'Bachelor of Technology',
        description: 'Indian Institute of Technology, Gandhinagar (2018-2022)',
      },
    ],
  },
  {
    category: 'Leadership',
    items: [
      {
        title: 'Departmental Postgraduate Representative',
        description: 'Material Science Center, IIT Kharagpur (Aug 2023 - July 2024)',
      },
      {
        title: 'Team Lead',
        description: 'Led engineering team at Pepper Square through agile cycles, architecture discussions, and code reviews',
      },
    ],
  },
  {
    category: 'Expertise',
    items: [
      {
        title: 'AI & LLM Systems',
        description: 'Built AI-driven systems with FAISS, ChromaDB, multi-agent RAG workflows, and LLM-powered chatbots',
      },
      {
        title: 'Full-Stack Development',
        description: 'Expert in MERN stack, NestJS, microservices architecture, and enterprise payment integrations',
      },
    ],
  },
];

export function AuxiliaryModules() {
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
            Auxiliary Modules
          </motion.h2>
          <motion.div
            className="h-[1px] bg-[#00e6ff]"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {MODULES.map((module, index) => (
            <motion.div
              key={module.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ModuleCard module={module} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModuleCard({ module }: { module: Module }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="h-full border border-[#1a1a1a] bg-[#0f0f0f] p-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{
        borderColor: '#00e6ff',
        boxShadow: '0 0 20px rgba(0, 230, 255, 0.1)',
      }}
    >
      <motion.div
        className="mb-4 font-mono text-sm text-[#00e6ff]"
        animate={{ x: isHovered ? 4 : 0 }}
      >
        /{module.category.toLowerCase().replace(' ', '_')}
      </motion.div>
      <div className="space-y-4">
        {module.items.map((item, i) => (
          <motion.div
            key={i}
            className="border-l-2 border-[#1a1a1a] pl-3 hover:border-[#00e6ff]"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4 }}
          >
            <div className="mb-1 text-sm text-[#e8e8e8]">{item.title}</div>
            <div className="text-xs text-[#888]">{item.description}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
