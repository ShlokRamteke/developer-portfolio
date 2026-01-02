import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Service {
  name: string;
  description: string;
  stack: string[];
  status: 'live' | 'beta' | 'archived';
  image?: string;
  links: {
    demo?: string;
    code?: string;
  };
}

const SERVICES: Service[] = [
  {
    name: 'Budget Beam',
    description: 'Personal Finance Tracker - Engineered a performant expense tracker with 30% faster data retrieval using Drizzle ORM. Implemented Clerk authentication, advanced budgeting features, and financial dashboard.',
    stack: ['Next.js', 'Drizzle ORM', 'Clerk', 'PostgreSQL', 'Tailwind CSS'],
    status: 'live',
    image: '/budgetBeam.png',
    links: {
      demo: 'https://budget-beam-buddy.vercel.app/',
      code: 'https://github.com/shlok-ramteke/budget-beam',
    },
  },
  {
    name: 'FormInsight',
    description: 'Form Data Analysis Tool - Built an AI-powered RAG system using Google\'s Gemini and embeddings to analyze form responses dynamically. Developed a full-stack app (React + Node.js) for storing and processing form data with context-aware search.',
    stack: ['React', 'Node.js', 'Express.js', 'RAG', 'Gemini', 'LLM'],
    status: 'live',
    image: '/formInsight.png',
    links: {
      demo: 'https://rag-forms.vercel.app/',
      code: 'https://github.com/shlok-ramteke/forminsight',
    },
  },
  {
    name: 'ConvertZone',
    description: 'Media Conversion Application - Created a browser-based tool for converting 15+ video/image formats with no server uploads needed. Enabled media conversion entirely on the user\'s browser, ensuring fast, secure, and private processing.',
    stack: ['Next.js', 'FFMPEG', 'React'],
    status: 'live',
    image: '/convert-zone.png',
    links: {
      demo: 'https://convertzone.vercel.app/',
      code: 'https://github.com/shlok-ramteke/convertzone',
    },
  },
  {
    name: 'The Inkling',
    description: 'A Full-Stack Blog Application - Modern blogging platform with rich text editing, comments, and user authentication. Built with Next.js and MongoDB for a seamless content management experience.',
    stack: ['Next.js', 'React', 'MongoDB', 'Node.js'],
    status: 'live',
    image: '/inkling.png',
    links: {
      demo: 'https://inklings-tech.netlify.app/',
      code: 'https://github.com/shlok-ramteke/the-inkling',
    },
  },
  {
    name: 'Game Manager',
    description: 'A Game Library Manager - Organize and manage your game collection with detailed information and tracking. Built with React and modern state management for a smooth user experience.',
    stack: ['React', 'Node.js', 'Tailwind CSS'],
    status: 'live',
    image: '/game-library.png',
    links: {
      demo: 'https://mygamemanager.netlify.app/',
      code: 'https://github.com/shlok-ramteke/game-manager',
    },
  },
];

export function RunningServices() {
  return (
    <section id="services" className="border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <motion.h2 
            className="mb-2 font-mono text-2xl text-[#e8e8e8]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Running Services
          </motion.h2>
          <motion.div 
            className="h-[1px] bg-[#00e6ff]"
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ServiceCard service={service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative h-full border border-[#1a1a1a] bg-[#0f0f0f] p-6 transition-colors hover:border-[#00e6ff]/30"
      whileHover={{ 
        y: -4,
        boxShadow: '0 10px 30px rgba(0, 230, 255, 0.1)'
      }}
    >
      {/* Corner brackets */}
      <motion.div
        className="absolute left-0 top-0 h-4 w-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      >
        <div className="absolute left-0 top-0 h-[2px] w-4 bg-[#00e6ff]" />
        <div className="absolute left-0 top-0 h-4 w-[2px] bg-[#00e6ff]" />
      </motion.div>
      <motion.div
        className="absolute bottom-0 right-0 h-4 w-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
      >
        <div className="absolute bottom-0 right-0 h-[2px] w-4 bg-[#00e6ff]" />
        <div className="absolute bottom-0 right-0 h-4 w-[2px] bg-[#00e6ff]" />
      </motion.div>

      {/* Project Image */}
      {service.image && (
        <motion.div
          className="mb-4 overflow-hidden rounded border border-[#1a1a1a]"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <ImageWithFallback
            src={service.image}
            alt={service.name}
            className="h-48 w-full object-cover"
          />
        </motion.div>
      )}

      {/* Status indicator */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <motion.div
            className={`h-2 w-2 rounded-full ${
              service.status === 'live'
                ? 'bg-[#00e6ff]'
                : service.status === 'beta'
                ? 'bg-yellow-500'
                : 'bg-[#666]'
            }`}
            animate={{
              boxShadow: service.status === 'live'
                ? ['0 0 0 0 rgba(0, 230, 255, 0.7)', '0 0 0 6px rgba(0, 230, 255, 0)']
                : 'none'
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          />
          <span className="font-mono text-xs uppercase text-[#666]">
            {service.status}
          </span>
        </div>

        <motion.div 
          className="flex gap-2"
          animate={{ x: isHovered ? -4 : 0 }}
        >
          {service.links.demo && (
            <motion.a
              href={service.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#666] transition-colors hover:text-[#00e6ff]"
              aria-label="View demo"
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
            >
              <ExternalLink size={16} />
            </motion.a>
          )}
          {service.links.code && (
            <motion.a
              href={service.links.code}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#666] transition-colors hover:text-[#00e6ff]"
              aria-label="View code"
              whileHover={{ scale: 1.2, rotate: -15 }}
              whileTap={{ scale: 0.9 }}
            >
              <Github size={16} />
            </motion.a>
          )}
        </motion.div>
      </div>

      {/* Service name */}
      <h3 className="mb-3 font-mono text-lg text-[#e8e8e8]">
        {service.name}
      </h3>

      {/* Description */}
      <p className="mb-6 text-sm text-[#b8b8b8]">
        {service.description}
      </p>

      {/* Stack */}
      <div className="flex flex-wrap gap-2">
        {service.stack.map((tech, i) => (
          <motion.span
            key={tech}
            className="border border-[#1a1a1a] bg-[#0a0a0a] px-2 py-1 font-mono text-xs text-[#888]"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ 
              borderColor: '#00e6ff',
              color: '#00e6ff',
              scale: 1.05
            }}
          >
            {tech}
          </motion.span>
        ))}
      </div>

      {/* Hover effect */}
      {isHovered && (
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] bg-[#00e6ff]"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>
  );
}