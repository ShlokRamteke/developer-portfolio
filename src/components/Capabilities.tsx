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
    'Next.js': <Box className={iconClass} />,
    'React': <Sparkles className={iconClass} />,
    'JavaScript': <Code className={iconClass} />,
    'Redux': <Layers className={iconClass} />,
    'Material-UI': <Box className={iconClass} />,
    'Bootstrap': <Box className={iconClass} />,
    'Tailwind CSS': <Zap className={iconClass} />,
    'Node.js': <Server className={iconClass} />,
    'Express.js': <Server className={iconClass} />,
    'NestJS': <Server className={iconClass} />,
    'RabbitMQ': <Box className={iconClass} />,
    'Socket.io': <Zap className={iconClass} />,
    'Strapi CMS': <Box className={iconClass} />,
    'MongoDB': <Database className={iconClass} />,
    'PostgreSQL': <Database className={iconClass} />,
    'MySQL': <Database className={iconClass} />,
    'Firestore': <Database className={iconClass} />,
    'Supabase': <Database className={iconClass} />,
    'AWS': <Cloud className={iconClass} />,
    'Azure': <Cloud className={iconClass} />,
    'Docker': <Box className={iconClass} />,
    'Git': <Code className={iconClass} />,
    'Drizzle ORM': <Database className={iconClass} />,
    'LLM': <Sparkles className={iconClass} />,
    'Langchain': <Sparkles className={iconClass} />,
  };
  return iconMap[name] || <Box className={iconClass} />;
};

const CAPABILITIES: ModuleGroup[] = [
  {
    category: 'Frontend',
    categoryIcon: <Code className="h-5 w-5" />,
    modules: [
      { name: 'Next.js', version: '14.x', status: 'active', icon: getTechIcon('Next.js') },
      { name: 'React', version: '18.x', status: 'active', icon: getTechIcon('React') },
      { name: 'JavaScript', status: 'active', icon: getTechIcon('JavaScript') },
      { name: 'Redux', status: 'active', icon: getTechIcon('Redux') },
      { name: 'Material-UI', status: 'active', icon: getTechIcon('Material-UI') },
      { name: 'Bootstrap', status: 'active', icon: getTechIcon('Bootstrap') },
      { name: 'Tailwind CSS', status: 'active', icon: getTechIcon('Tailwind CSS') },
    ],
  },
  {
    category: 'Backend',
    categoryIcon: <Server className="h-5 w-5" />,
    modules: [
      { name: 'Node.js', status: 'active', icon: getTechIcon('Node.js') },
      { name: 'Express.js', status: 'active', icon: getTechIcon('Express.js') },
      { name: 'NestJS', status: 'active', icon: getTechIcon('NestJS') },
      { name: 'RabbitMQ', status: 'active', icon: getTechIcon('RabbitMQ') },
      { name: 'Socket.io', status: 'active', icon: getTechIcon('Socket.io') },
      { name: 'Strapi CMS', status: 'active', icon: getTechIcon('Strapi CMS') },
    ],
  },
  {
    category: 'Database',
    categoryIcon: <Database className="h-5 w-5" />,
    modules: [
      { name: 'MongoDB', status: 'active', icon: getTechIcon('MongoDB') },
      { name: 'PostgreSQL', status: 'active', icon: getTechIcon('PostgreSQL') },
      { name: 'MySQL', status: 'active', icon: getTechIcon('MySQL') },
      { name: 'Firestore', status: 'active', icon: getTechIcon('Firestore') },
      { name: 'Supabase', status: 'active', icon: getTechIcon('Supabase') },
    ],
  },
  {
    category: 'Tools & Cloud',
    categoryIcon: <Cloud className="h-5 w-5" />,
    modules: [
      { name: 'AWS', status: 'active', icon: getTechIcon('AWS') },
      { name: 'Azure', status: 'active', icon: getTechIcon('Azure') },
      { name: 'Docker', status: 'active', icon: getTechIcon('Docker') },
      { name: 'Git', status: 'active', icon: getTechIcon('Git') },
      { name: 'Drizzle ORM', status: 'active', icon: getTechIcon('Drizzle ORM') },
      { name: 'LLM', status: 'active', icon: getTechIcon('LLM') },
      { name: 'Langchain', status: 'active', icon: getTechIcon('Langchain') },
    ],
  },
];

export function Capabilities() {
  return (
    <section className="border-b border-[#1a1a1a] px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader>Capabilities</SectionHeader>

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

function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-12">
      <motion.h2 
        className="mb-2 font-mono text-2xl text-[#e8e8e8]"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        {children}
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