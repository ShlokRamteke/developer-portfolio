import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { ENV } from '../utils/env';

export function SystemFooter() {
  const [terminalText, setTerminalText] = useState('');
  const fullText = '> System ready. Open to opportunities and collaborations.';

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setTerminalText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        {/* Terminal output */}
        <motion.div
          className="mb-12 border border-[#1a1a1a] bg-[#0f0f0f] p-6"
          whileHover={{ borderColor: '#00e6ff30' }}
        >
          <div className="mb-2 flex items-center gap-2">
            <motion.div
              className="h-3 w-3 rounded-full bg-red-500"
              whileHover={{ scale: 1.2 }}
            />
            <motion.div
              className="h-3 w-3 rounded-full bg-yellow-500"
              whileHover={{ scale: 1.2 }}
            />
            <motion.div
              className="h-3 w-3 rounded-full bg-green-500"
              whileHover={{ scale: 1.2 }}
            />
          </div>
          <div className="font-mono text-sm text-[#00e6ff]">
            {terminalText}
            <motion.span
              className="ml-1 inline-block h-4 w-[2px] bg-[#00e6ff]"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </div>
        </motion.div>

        {/* Contact grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {/* Email */}
          <ContactLink
            icon={<Mail size={20} />}
            label="Email"
            value={ENV.EMAIL_ID || "your.email@example.com"}
            href={`mailto:${ENV.EMAIL_ID || "your.email@example.com"}`}
          />

          {/* GitHub */}
          <ContactLink
            icon={<Github size={20} />}
            label="GitHub"
            value={ENV.GITHUB_PROFILE_URL?.replace("https://", "") || "github.com/username"}
            href={ENV.GITHUB_PROFILE_URL || "https://github.com/username"}
          />

          {/* LinkedIn */}
          <ContactLink
            icon={<Linkedin size={20} />}
            label="LinkedIn"
            value={ENV.LINKEDIN_PROFILE_URL?.replace("https://", "") || "linkedin.com/in/username"}
            href={ENV.LINKEDIN_PROFILE_URL || "https://linkedin.com/in/username"}
          />
        </div>

        {/* System info */}
        <div className="mt-12 border-t border-[#1a1a1a] pt-8">
          <div className="flex flex-wrap gap-x-8 gap-y-4 font-mono text-xs text-[#666]">
            <motion.div
              whileHover={{ color: '#00e6ff' }}
            >
              <span className="text-[#888]">BUILD:</span> 2026.08.18
            </motion.div>
            <motion.div
              whileHover={{ color: '#00e6ff' }}
            >
              <span className="text-[#888]">UPDATED:</span> 2026-08-18 13:52 IST
            </motion.div>
            <motion.div
              whileHover={{ color: '#00e6ff' }}
            >
              <span className="text-[#888]">VERSION:</span> 1.1.0
            </motion.div>
            <motion.div
              whileHover={{ color: '#00e6ff' }}
            >
              <span className="text-[#888]">RUNTIME:</span> Production
            </motion.div>
            {/* <motion.div
              whileHover={{ color: '#00e6ff' }}
            >
              <span className="text-[#888]">LICENSE:</span> MIT
            </motion.div> */}
          </div>
        </div>
      </div>
    </footer>
  );
}

function ContactLink({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={href}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group block border border-[#1a1a1a] bg-[#0f0f0f] p-6 transition-colors hover:border-[#00e6ff]/30"
      whileHover={{
        y: -2,
        boxShadow: '0 10px 30px rgba(0, 230, 255, 0.1)'
      }}
    >
      <div className="mb-4 flex items-center gap-3">
        <motion.div
          className="text-[#666] transition-colors group-hover:text-[#00e6ff]"
          whileHover={{ scale: 1.2, rotate: 360 }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>
        <div className="font-mono text-sm text-[#888]">{label}</div>
      </div>
      <div className="text-sm text-[#e8e8e8]">{value}</div>

      {isHovered && (
        <motion.div
          className="mt-4 h-[1px] bg-[#00e6ff]"
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.a>
  );
}