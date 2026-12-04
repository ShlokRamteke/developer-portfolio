import React from 'react';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { ENV } from '../utils/env';

export function SystemFooter() {
  const email = ENV.EMAIL_ID || 'your.email@example.com';
  const githubUrl = ENV.GITHUB_PROFILE_URL || 'https://github.com/ShlokRamteke';
  const linkedinUrl = ENV.LINKEDIN_PROFILE_URL || 'https://linkedin.com';

  return (
    <footer className="relative z-10 px-6 py-20 md:px-12 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Readiness Status Bar */}
        <div className="spatial-plate mb-10 flex flex-wrap items-center justify-between gap-4 rounded-lg px-5 py-4">
          <div className="flex items-center gap-3 font-mono-tech text-xs text-[#62b6ff]">
            <span className="h-2 w-2 rounded-full bg-[#34d399]" />
            <span>&gt; Systems green. Always down to talk agents, RAG, and hard engineering problems.</span>
          </div>
          <span className="font-mono-tech text-xs text-[#7f8ca6]">
            Three.js GLSL Field · Production
          </span>
        </div>

        {/* Direct Links Grid */}
        <div className="grid gap-5 md:grid-cols-3">
          <FooterLinkCard
            icon={<Mail className="h-4 w-4 text-[#ff7e36]" />}
            label="Email"
            value={email}
            href={`mailto:${email}`}
          />
          <FooterLinkCard
            icon={<Github className="h-4 w-4 text-[#62b6ff]" />}
            label="GitHub"
            value={githubUrl.replace('https://', '')}
            href={githubUrl}
            external
            relMe
          />
          <FooterLinkCard
            icon={<Linkedin className="h-4 w-4 text-[#62b6ff]" />}
            label="LinkedIn"
            value={linkedinUrl.replace('https://', '')}
            href={linkedinUrl}
            external
            relMe
          />
        </div>

        {/* Metadata Strip */}
        <div
          className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 font-mono-tech text-xs text-[#7f8ca6]"
          style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
        >
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <span>BUILD: 2026.12.04</span>
            <span>RUNTIME: Production</span>
            <a href="/llms.txt" className="text-[#9aa4b8] transition-colors hover:text-[#62b6ff]">
              llms.txt
            </a>
          </div>
          <span>Shlok Ramteke — Bengaluru, India</span>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkCard({
  icon,
  label,
  value,
  href,
  external = false,
  relMe = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  relMe?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? (relMe ? 'me noopener noreferrer' : 'noopener noreferrer') : undefined}
      className="spatial-plate group flex flex-col justify-between rounded-lg p-5"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5 font-mono-tech text-xs text-[#9aa4b8]">
          {icon}
          <span>{label}</span>
        </div>
        <ArrowUpRight className="h-3.5 w-3.5 text-[#7f8ca6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff7e36]" />
      </div>
      <div className="mt-3 truncate text-sm font-medium text-[#f2f5fa]">{value}</div>
    </a>
  );
}
