import React, { useState } from 'react';
import { ExternalLink, Github, Radio, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { SpatialTiltCard } from './SpatialTiltCard';

interface Service {
  name: string;
  description: string;
  stack: string[];
  status: 'live' | 'beta' | 'archived';
  image: string;
  width: number;
  height: number;
  links: {
    demo?: string;
    code?: string;
  };
}

const SERVICES: Service[] = [
  {
    name: 'CipherForm',
    description:
      'Privacy-first form builder and conversational RAG analytics engine. Implements zero-knowledge AES-256-GCM field encryption, real-time Google Gemini vector retrieval with SSE streaming citations, and multi-draft autosave.',
    stack: [
      'React',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Gemini RAG',
      'AES-256-GCM',
      'Clerk Auth',
      'TailwindCSS',
    ],
    status: 'live',
    image: '/cipherform.png',
    width: 2400,
    height: 1582,
    links: {
      demo: 'https://cipherforms.vercel.app',
      code: 'https://github.com/ShlokRamteke/cipherForms',
    },
  },
  {
    name: 'ConvertZone',
    description:
      'A high-performance, client-side media conversion suite powered by WebAssembly and Next.js. Converts, trims, compresses, and extracts audio from 4K videos and images entirely in the browser with zero server uploads.',
    stack: ['React', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'FFmpeg WASM', 'WebAssembly', 'Radix UI'],
    status: 'live',
    image: '/convertzone.png',
    width: 2400,
    height: 1582,
    links: {
      demo: 'https://convertzone.vercel.app/',
      code: 'https://github.com/ShlokRamteke/convert-zone',
    },
  },
  {
    name: 'Budget Beam',
    description:
      'Personal finance tracker built with Next.js — engineered a fast expense tracker with 30% faster data retrieval using Drizzle ORM, with Clerk auth, smart budgeting features, and a clean financial dashboard.',
    stack: ['Next.js', 'Drizzle ORM', 'Clerk', 'PostgreSQL', 'Tailwind CSS'],
    status: 'live',
    image: '/budgetBeam.png',
    width: 1920,
    height: 916,
    links: {
      demo: 'https://budget-beam-buddy.vercel.app/',
      code: 'https://github.com/ShlokRamteke/Budget-Beam',
    },
  },
  {
    name: 'The Inkling',
    description:
      'Full-stack blog built with Next.js and MongoDB — modern editor, comments, and auth wrapped in a simple content management flow.',
    stack: ['Next.js', 'React', 'MongoDB', 'Node.js'],
    status: 'live',
    image: '/inkling.png',
    width: 1333,
    height: 636,
    links: {
      demo: 'https://inklings-tech.netlify.app/',
      code: 'https://github.com/ShlokRamteke/the-inkling',
    },
  },
  {
    name: 'Game Manager',
    description:
      'Game library manager in React — organise and track a game collection with a smooth UI and simple filters.',
    stack: ['React', 'Node.js', 'Tailwind CSS'],
    status: 'live',
    image: '/game-library.png',
    width: 1333,
    height: 636,
    links: {
      demo: 'https://mygamemanager.netlify.app/',
      code: 'https://github.com/ShlokRamteke/game-manger',
    },
  },
];

interface RunningServicesProps {
  motionEnabled?: boolean;
  flightDeckMode?: boolean;
  activeProjectIndex?: number;
  onSelectProjectIndex?: (index: number) => void;
  onCardPulse?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export function RunningServices({
  motionEnabled = true,
  flightDeckMode = false,
  activeProjectIndex,
  onSelectProjectIndex,
  onCardPulse,
  onNavigateSection,
}: RunningServicesProps) {
  const [localIndex, setLocalIndex] = useState(0);
  const [hoveredName, setHoveredName] = useState<string | null>(null);

  const selectedIndex =
    typeof activeProjectIndex === 'number' ? activeProjectIndex : localIndex;
  const activeService = SERVICES[selectedIndex] || SERVICES[0];
  const [featured, ...rest] = SERVICES;

  const selectService = (idx: number) => {
    setLocalIndex(idx);
    onSelectProjectIndex?.(idx);
    onCardPulse?.();
  };

  if (flightDeckMode) {
    return (
      <section
        id="services"
        data-section="services"
        tabIndex={-1}
        className="w-full px-6 py-5 focus:outline-none md:px-12 lg:px-16"
      >
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display-3d text-3xl font-bold text-[#f2f5fa] md:text-4xl">
                Running Services &amp; AI Systems
              </h2>
              <div className="section-heading-rule mt-2.5" />
            </div>

            <div className="flex items-center gap-2 font-mono-tech text-xs text-[#9aa4b8]">
              <span>
                Scroll or click · 0{selectedIndex + 1} / 0{SERVICES.length}
              </span>
              <button
                type="button"
                onClick={() => selectService((selectedIndex - 1 + SERVICES.length) % SERVICES.length)}
                aria-label="Previous project"
                className="flex h-7 w-7 items-center justify-center rounded border border-white/10 bg-[#0c1019]/80 text-[#f2f5fa] hover:border-[#62b6ff]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => selectService((selectedIndex + 1) % SERVICES.length)}
                aria-label="Next project"
                className="flex h-7 w-7 items-center justify-center rounded border border-white/10 bg-[#0c1019]/80 text-[#f2f5fa] hover:border-[#ff7e36]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            {/* Active Deployment Spatial Plate */}
            <div className="lg:col-span-8">
              <SpatialTiltCard
                disabled={!motionEnabled}
                maxTiltDeg={3.5}
                onCardHover={() => {
                  setHoveredName(activeService.name);
                  onCardPulse?.();
                }}
                onMouseLeave={() => setHoveredName(null)}
                className="overflow-hidden rounded-lg"
              >
                <div className="flex h-full flex-col">
                  <div
                    className="relative flex h-56 w-full items-center justify-center overflow-hidden border-b p-3 md:h-64"
                    style={{ borderColor: 'rgba(232, 238, 250, 0.08)', backgroundColor: '#06070b' }}
                  >
                    <ImageWithFallback
                      src={activeService.image}
                      alt={`${activeService.name} — live production interface`}
                      width={activeService.width}
                      height={activeService.height}
                      loading="lazy"
                      className="max-h-full max-w-full rounded object-contain transition-transform duration-500"
                      style={{
                        transform: hoveredName === activeService.name ? 'scale(1.02)' : 'scale(1)',
                      }}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 md:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display-3d text-2xl font-bold text-[#f2f5fa]">
                          {activeService.name}
                        </h3>
                        <StatusPill status={activeService.status} />
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#c4cde0]">
                        {activeService.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {activeService.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border px-2 py-0.5 font-mono-tech text-xs text-[#b4bfd4]"
                            style={{
                              borderColor: 'rgba(232, 238, 250, 0.12)',
                              backgroundColor: 'rgba(6, 7, 11, 0.65)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ServiceLinks links={activeService.links} onNavigateSection={onNavigateSection} />
                  </div>
                </div>
              </SpatialTiltCard>
            </div>

            {/* 5-Deployment Selector Rail */}
            <div className="flex flex-col justify-between gap-2.5 lg:col-span-4">
              {SERVICES.map((svc, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={svc.name}
                    type="button"
                    onClick={() => selectService(idx)}
                    className="spatial-plate flex w-full items-center gap-3.5 rounded-lg p-3 text-left transition-all"
                    style={{
                      borderColor: isSelected
                        ? 'rgba(255, 126, 54, 0.65)'
                        : 'rgba(232, 238, 250, 0.09)',
                      backgroundColor: isSelected
                        ? 'rgba(255, 126, 54, 0.13)'
                        : 'rgba(12, 16, 25, 0.72)',
                    }}
                  >
                    <div
                      className="flex h-12 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded border p-1"
                      style={{ borderColor: 'rgba(232, 238, 250, 0.1)', backgroundColor: '#06070b' }}
                    >
                      <ImageWithFallback
                        src={svc.image}
                        alt={svc.name}
                        width={svc.width}
                        height={svc.height}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-display-3d text-sm font-bold text-[#f2f5fa]">
                          {svc.name}
                        </span>
                        <span
                          className="font-mono-tech text-xs"
                          style={{ color: isSelected ? '#ff7e36' : '#7f8ca6' }}
                        >
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="mt-0.5 truncate font-mono-tech text-xs text-[#9aa4b8]">
                        {svc.stack.slice(0, 3).join(' · ')}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="services"
      className="section-band scroll-mt-20 px-6 py-24 md:px-12 lg:px-16"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display-3d text-3xl font-bold text-[#f2f5fa] md:text-4xl">
              Running Services &amp; AI Systems
            </h2>
            <div className="section-heading-rule mt-3" />
          </div>
          <div className="font-mono-tech text-xs text-[#9aa4b8]">
            {SERVICES.length} verified production deployments
          </div>
        </div>

        {/* Featured Flagship Deployment */}
        <div className="mb-8 scroll-elevation-reveal">
          <SpatialTiltCard
            disabled={!motionEnabled}
            maxTiltDeg={3.5}
            onCardHover={() => {
              setHoveredName(featured.name);
              onCardPulse?.();
            }}
            onMouseLeave={() => setHoveredName(null)}
            className="overflow-hidden rounded-lg"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              <div
                className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b p-3 lg:col-span-7 lg:border-b-0 lg:border-r"
                style={{ borderColor: 'rgba(232, 238, 250, 0.08)', backgroundColor: '#06070b' }}
              >
                <ImageWithFallback
                  src={featured.image}
                  alt={`${featured.name} — live production interface`}
                  width={featured.width}
                  height={featured.height}
                  loading="lazy"
                  className="max-h-full max-w-full rounded object-contain transition-transform duration-500"
                  style={{
                    transform: hoveredName === featured.name ? 'scale(1.02)' : 'scale(1)',
                  }}
                />
              </div>

              <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display-3d text-2xl font-bold text-[#f2f5fa]">
                      {featured.name}
                    </h3>
                    <StatusPill status={featured.status} />
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#c4cde0]">
                    {featured.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {featured.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border px-2 py-0.5 font-mono-tech text-xs text-[#b4bfd4]"
                        style={{
                          borderColor: 'rgba(232, 238, 250, 0.12)',
                          backgroundColor: 'rgba(6, 7, 11, 0.65)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ServiceLinks links={featured.links} onNavigateSection={onNavigateSection} />
              </div>
            </div>
          </SpatialTiltCard>
        </div>

        {/* Remaining 4 Spatial Service Plates */}
        <div className="grid gap-6 md:grid-cols-2">
          {rest.map((service) => (
            <div key={service.name} className="scroll-elevation-reveal">
              <SpatialTiltCard
                disabled={!motionEnabled}
                maxTiltDeg={4.5}
                onCardHover={() => {
                  setHoveredName(service.name);
                  onCardPulse?.();
                }}
                onMouseLeave={() => setHoveredName(null)}
                className="flex flex-col overflow-hidden rounded-lg"
              >
                <div
                  className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b p-2.5"
                  style={{ borderColor: 'rgba(232, 238, 250, 0.08)', backgroundColor: '#06070b' }}
                >
                  <ImageWithFallback
                    src={service.image}
                    alt={`${service.name} — live production interface`}
                    width={service.width}
                    height={service.height}
                    loading="lazy"
                    className="max-h-full max-w-full rounded object-contain transition-transform duration-500"
                    style={{
                      transform: hoveredName === service.name ? 'scale(1.02)' : 'scale(1)',
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display-3d text-xl font-bold text-[#f2f5fa]">
                        {service.name}
                      </h3>
                      <StatusPill status={service.status} />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#c4cde0]">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {service.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border px-2 py-0.5 font-mono-tech text-xs text-[#b4bfd4]"
                          style={{
                            borderColor: 'rgba(232, 238, 250, 0.12)',
                            backgroundColor: 'rgba(6, 7, 11, 0.65)',
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ServiceLinks links={service.links} onNavigateSection={onNavigateSection} />
                </div>
              </SpatialTiltCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatusPill({ status }: { status: Service['status'] }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tech text-xs uppercase text-[#34d399]"
      style={{
        borderColor: 'rgba(52, 211, 153, 0.35)',
        backgroundColor: 'rgba(52, 211, 153, 0.1)',
      }}
    >
      <Radio className="h-3 w-3" />
      <span>{status}</span>
    </span>
  );
}

function ServiceLinks({
  links,
  onNavigateSection,
}: {
  links: Service['links'];
  onNavigateSection?: (sectionId: string) => void;
}) {
  return (
    <div
      className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t pt-4"
      style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
    >
      <div className="flex flex-wrap items-center gap-4">
        {links.demo && (
          <a
            href={links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[#ff7e36] transition-colors hover:text-[#fff4ec]"
          >
            <span>Live Deployment</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        )}
        {links.code && (
          <a
            href={links.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-medium text-[#62b6ff] transition-colors hover:text-[#f2f5fa]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>Source Code</span>
          </a>
        )}
      </div>

      <a
        href="#contact"
        onClick={(e) => {
          if (onNavigateSection) {
            e.preventDefault();
            onNavigateSection('contact');
          }
        }}
        className="font-mono-tech text-xs text-[#9aa4b8] transition-colors hover:text-[#ff7e36]"
      >
        Discuss a build →
      </a>
    </div>
  );
}
