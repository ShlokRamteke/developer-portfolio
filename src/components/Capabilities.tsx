import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Code, 
  Server, 
  Database, 
  Cloud,
  CheckCircle2,
  Sparkles,
  Box,
  Layers,
  Zap
} from 'lucide-react';

interface Module {
  name: string;
  version?: string;
  status: 'active' | 'deprecated';
  icon?: React.ReactNode;
}

interface ModuleGroup {
  category: string;
  modules: Module[];
  categoryIcon: React.ReactNode;
}

// Icon mapping for technologies
const getTechIcon = (name: string): React.ReactNode => {
  const iconClass = "h-4 w-4 text-[#00e6ff]";
  const iconMap: Record<string, React.ReactNode> = {
    // Agentic AI & LLMs
    'LangGraph': <Sparkles className={iconClass} />,
    'LangChain': <Sparkles className={iconClass} />,
    'Multi-Agent Systems': <Layers className={iconClass} />,
    'Autonomous Agents': <Sparkles className={iconClass} />,
    'Tool Calling': <Zap className={iconClass} />,
    'Gemini & OpenAI API': <Sparkles className={iconClass} />,
    'Guardrails & Evals': <CheckCircle2 className={iconClass} />,
    // RAG & Vector
    'Advanced RAG': <Database className={iconClass} />,
    'Hybrid Search': <Database className={iconClass} />,
    'ChromaDB': <Database className={iconClass} />,
    'Pinecone': <Database className={iconClass} />,
    'pgvector': <Database className={iconClass} />,
    'Embeddings': <Layers className={iconClass} />,
    // Full-Stack & Systems
    'TypeScript': <Code className={iconClass} />,
    'Python': <Code className={iconClass} />,
    'Next.js': <Box className={iconClass} />,
    'React': <Box className={iconClass} />,
    'Node.js': <Server className={iconClass} />,
    'WebAssembly': <Zap className={iconClass} />,
    // Cloud & Data
    'PostgreSQL': <Database className={iconClass} />,
    'MongoDB': <Database className={iconClass} />,
    'Drizzle ORM': <Database className={iconClass} />,
    'Supabase': <Database className={iconClass} />,
    'Docker': <Box className={iconClass} />,
    'AWS': <Cloud className={iconClass} />,
  };
  return iconMap[name] || <Box className={iconClass} />;
};

const CAPABILITIES: ModuleGroup[] = [
  {
    category: 'Agentic AI & Orchestration',
    categoryIcon: <Sparkles className="h-5 w-5" />,
    modules: [
      { name: 'LangGraph', status: 'active', icon: getTechIcon('LangGraph') },
      { name: 'Multi-Agent Systems', status: 'active', icon: getTechIcon('Multi-Agent Systems') },
      { name: 'Autonomous Agents', status: 'active', icon: getTechIcon('Autonomous Agents') },
      { name: 'Tool Calling', status: 'active', icon: getTechIcon('Tool Calling') },
      { name: 'LangChain', status: 'active', icon: getTechIcon('LangChain') },
      { name: 'Gemini & OpenAI API', status: 'active', icon: getTechIcon('Gemini & OpenAI API') },
      { name: 'Guardrails & Evals', status: 'active', icon: getTechIcon('Guardrails & Evals') },
    ],
  },
  {
    category: 'RAG & Vector Architecture',
    categoryIcon: <Database className="h-5 w-5" />,
    modules: [
      { name: 'Advanced RAG', status: 'active', icon: getTechIcon('Advanced RAG') },
      { name: 'Hybrid Search', status: 'active', icon: getTechIcon('Hybrid Search') },
      { name: 'pgvector', status: 'active', icon: getTechIcon('pgvector') },
      { name: 'ChromaDB', status: 'active', icon: getTechIcon('ChromaDB') },
      { name: 'Pinecone', status: 'active', icon: getTechIcon('Pinecone') },
      { name: 'Embeddings', status: 'active', icon: getTechIcon('Embeddings') },
    ],
  },
  {
    category: 'Full-Stack & Systems',
    categoryIcon: <Code className="h-5 w-5" />,
    modules: [
      { name: 'TypeScript', status: 'active', icon: getTechIcon('TypeScript') },
      { name: 'Python', status: 'active', icon: getTechIcon('Python') },
      { name: 'Next.js', version: '14.x', status: 'active', icon: getTechIcon('Next.js') },
      { name: 'React', version: '18.x', status: 'active', icon: getTechIcon('React') },
      { name: 'Node.js', status: 'active', icon: getTechIcon('Node.js') },
      { name: 'WebAssembly', status: 'active', icon: getTechIcon('WebAssembly') },
    ],
  },
  {
    category: 'Cloud & Data Infrastructure',
    categoryIcon: <Cloud className="h-5 w-5" />,
    modules: [
      { name: 'PostgreSQL', status: 'active', icon: getTechIcon('PostgreSQL') },
      { name: 'MongoDB', status: 'active', icon: getTechIcon('MongoDB') },
      { name: 'Supabase', status: 'active', icon: getTechIcon('Supabase') },
      { name: 'Drizzle ORM', status: 'active', icon: getTechIcon('Drizzle ORM') },
      { name: 'Docker', status: 'active', icon: getTechIcon('Docker') },
      { name: 'AWS', status: 'active', icon: getTechIcon('AWS') },
    ],
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-16 border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader title="Capabilities" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((group, index) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ModuleGroup group={group} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ModuleGroup({ group }: { group: ModuleGroup }) {
  const [isHovered, setIsHovered] = useState(false);
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);
  
  return (
    <motion.div 
      className="relative border border-[#1a1a1a] bg-[#0f0f0f] p-6 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setHoveredModule(null);
      }}
      whileHover={{ 
        borderColor: '#00e6ff',
        boxShadow: '0 0 30px rgba(0, 230, 255, 0.15)',
        y: -2
      }}
    >
      {/* Corner accent */}
      <motion.div
        className="absolute right-0 top-0 h-8 w-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <div className="absolute right-0 top-0 h-[2px] w-8 bg-[#00e6ff]" />
        <div className="absolute right-0 top-0 h-8 w-[2px] bg-[#00e6ff]" />
      </motion.div>
      
      {/* Category header with icon */}
      <motion.div 
        className="mb-6 flex items-center gap-2 font-mono text-sm text-[#00e6ff]"
        animate={{ x: isHovered ? 4 : 0 }}
        transition={{ duration: 0.2 }}
      >
        <motion.div
          animate={{ 
            rotate: isHovered ? [0, -10, 10, 0] : 0,
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 0.3 }}
        >
          {group.categoryIcon}
        </motion.div>
        <span>/{group.category.toLowerCase()}</span>
      </motion.div>
      
      <div className="space-y-3">
        {group.modules.map((module, i) => (
          <motion.div
            key={module.name}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            onMouseEnter={() => setHoveredModule(module.name)}
            onMouseLeave={() => setHoveredModule(null)}
          >
            <ModuleItem 
              module={module} 
              isHighlighted={hoveredModule === module.name}
            />
          </motion.div>
        ))}
      </div>
      
      {/* Bottom accent line on hover */}
      {isHovered && (
        <motion.div
          className="absolute bottom-0 left-0 h-[2px] bg-[#00e6ff]"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.3, delay: 0.1 }}
        />
      )}
    </motion.div>
  );
}

function ModuleItem({ module, isHighlighted }: { module: Module; isHighlighted?: boolean }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative cursor-default border-l-2 border-transparent pl-3 transition-all duration-200"
      animate={{
        borderColor: isHovered || isHighlighted ? '#00e6ff' : 'transparent',
        x: isHovered ? 4 : 0,
        backgroundColor: isHovered ? 'rgba(0, 230, 255, 0.05)' : 'transparent',
      }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <motion.div
            animate={{
              scale: isHovered ? [1, 1.2, 1] : 1,
              rotate: isHovered ? [0, 5, -5, 0] : 0,
            }}
            transition={{ duration: 0.3 }}
          >
            {module.icon}
          </motion.div>
          <span className="text-sm text-[#e8e8e8]">{module.name}</span>
        </div>
        <div className="flex items-center gap-2">
          {module.version && (
            <motion.span 
              className="font-mono text-xs text-[#666]"
              animate={{ 
                color: isHovered ? '#00e6ff' : '#666',
                scale: isHovered ? 1.1 : 1
              }}
            >
              {module.version}
            </motion.span>
          )}
          <motion.div
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1 : 0.8,
            }}
            transition={{ duration: 0.2 }}
          >
            <CheckCircle2 className="h-3 w-3 text-[#00e6ff]" />
          </motion.div>
        </div>
      </div>
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          className="mt-2 flex items-center gap-2 font-mono text-xs text-[#00e6ff]"
        >
          <motion.div
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            →
          </motion.div>
          <span>status: {module.status}</span>
        </motion.div>
      )}
      
      {/* Glow effect on hover */}
      {isHovered && (
        <motion.div
          className="absolute -left-1 top-0 h-full w-1 bg-[#00e6ff] opacity-50 blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
        />
      )}
    </motion.div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-12">
      <motion.h2 
        className="mb-2 font-mono text-2xl text-[#e8e8e8]"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        {title}
      </motion.h2>
      <motion.div 
        className="h-[1px] bg-[#00e6ff]"
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
      />
    </div>
  );
}