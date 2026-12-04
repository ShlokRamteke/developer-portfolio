import React from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Play,
  Square,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { SpatialTiltCard } from './SpatialTiltCard';
import { ENV } from '../utils/env';

interface SystemHeaderProps {
  motionEnabled: boolean;
  inFlight?: boolean;
  autoFly?: boolean;
  onToggleAutoFly?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

const FLAGSHIP_SYSTEMS = ['CipherForm', 'ConvertZone', 'Budget Beam'];

const PROOF_STRIP_ITEMS: Array<{
  label: string;
  value: string;
  section: 'experience' | 'auxiliary-modules' | 'services';
}> = [
  { label: 'NOW', value: 'SWE · Autodesk', section: 'experience' },
  { label: 'PREV', value: 'SWE II · Pepper Square', section: 'experience' },
  { label: 'IIT', value: 'M.Tech KGP · B.Tech GN', section: 'auxiliary-modules' },
  { label: 'SHIPPED', value: '5 Live Systems', section: 'services' },
];

export function SystemHeader({
  motionEnabled,
  inFlight = false,
  autoFly = false,
  onToggleAutoFly,
  onNavigateSection,
}: SystemHeaderProps) {
  const navigateTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(id);
    }
  };

  return (
    <section
      id="hero"
      data-section="hero"
      tabIndex={-1}
      className={`section-band relative flex items-center px-6 focus:outline-none md:px-12 lg:px-16 ${
        inFlight ? 'py-5' : 'min-h-[94vh] pb-16 pt-28'
      }`}
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Stack (7 columns) */}
          <div className="relative lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-20 -inset-y-16 -z-10"
              style={{
                background:
                  'radial-gradient(ellipse 68% 64% at 46% 52%, rgba(6, 7, 11, 0.78) 0%, rgba(6, 7, 11, 0.36) 44%, transparent 72%)',
              }}
            />

            <h1>
              <span
                className="block font-display-3d font-extrabold text-[#f2f5fa]"
                style={{
                  fontSize: 'clamp(2.85rem, 7vw, 5.6rem)',
                  lineHeight: 0.94,
                }}
              >
                SHLOK RAMTEKE
              </span>
              <span className="mt-4 block font-mono-tech text-sm font-medium tracking-wide text-[#ff7e36] md:text-base">
                Agentic AI Engineer — Multi-Agent Systems &amp; RAG
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-[#c4cde0] md:text-lg">
              Obsessed with autonomous multi-agent systems, sharp RAG retrieval, LLM reasoning
              loops, and shipping fast production AI platforms from Bengaluru,{'\u00A0'}India.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href="#services"
                onClick={(e) => navigateTo(e, 'services')}
                className="btn-spatial-primary whitespace-nowrap"
              >
                <span>Explore AI Systems</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              {inFlight && onToggleAutoFly && (
                <button
                  type="button"
                  onClick={onToggleAutoFly}
                  className="btn-spatial-secondary whitespace-nowrap"
                  style={{
                    borderColor: autoFly
                      ? 'rgba(255, 126, 54, 0.65)'
                      : 'rgba(98, 182, 255, 0.42)',
                    color: autoFly ? '#ff7e36' : '#f2f5fa',
                  }}
                >
                  {autoFly ? (
                    <Square className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5 text-[#62b6ff]" />
                  )}
                  <span>{autoFly ? 'Stop Tour' : 'Auto-Fly 3D'}</span>
                </button>
              )}

              <a
                href={ENV.GITHUB_PROFILE_URL || 'https://github.com/ShlokRamteke'}
                target="_blank"
                rel="me noopener noreferrer"
                className="btn-spatial-secondary whitespace-nowrap"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                onClick={(e) => navigateTo(e, 'contact')}
                className="btn-spatial-secondary whitespace-nowrap"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Minimalist Editorial "Now & Proof" Strip — unboxed so 3D terrain breathes */}
            <nav
              aria-label="Career and education highlights"
              className="mt-8 border-t pt-5"
              style={{ borderColor: 'rgba(232, 238, 250, 0.14)' }}
            >
              <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-nowrap sm:items-center sm:justify-between sm:gap-4">
                {PROOF_STRIP_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={`#${item.section}`}
                    onClick={(e) => navigateTo(e, item.section)}
                    className="group inline-flex flex-col transition-colors"
                    style={{ textShadow: '0 2px 14px rgba(6, 7, 11, 0.95)' }}
                  >
                    <span className="font-mono-tech text-xs uppercase tracking-[0.12em] text-[#ff7e36]">
                      {item.label}
                    </span>
                    <span className="mt-0.5 whitespace-nowrap text-sm font-medium text-[#f2f5fa] transition-colors group-hover:text-[#ff7e36]">
                      {item.value}
                    </span>
                  </a>
                ))}
              </div>
            </nav>
          </div>

          {/* Right Spatial Operator Portrait Monolith (5 columns) */}
          <div className="lg:col-span-5">
            <SpatialTiltCard
              disabled={!motionEnabled}
              maxTiltDeg={5}
              className="group overflow-hidden rounded-xl p-4"
            >
              <div
                className="relative h-56 w-full overflow-hidden rounded-lg border sm:h-64"
                style={{ borderColor: 'rgba(255, 126, 54, 0.35)', backgroundColor: '#06070b' }}
              >
                <ImageWithFallback
                  src="/photo.jpeg"
                  alt="Shlok Ramteke — Agentic AI Engineer"
                  width={640}
                  height={640}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_34%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(6, 7, 11, 0.42) 0%, transparent 24%, transparent 48%, rgba(12, 16, 25, 0.6) 76%, rgba(12, 16, 25, 0.96) 100%)',
                  }}
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-[#ff7e36]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-[#62b6ff]"
                />

                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 font-mono-tech text-xs text-[#34d399]">
                      <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                      <span>Building AI Systems</span>
                    </div>
                    <div className="mt-0.5 font-display-3d text-lg font-bold text-[#f2f5fa]">
                      Shlok Ramteke
                    </div>
                  </div>
                  <div
                    className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-tech text-xs text-[#f2f5fa]"
                    style={{
                      borderColor: 'rgba(232, 238, 250, 0.16)',
                      backgroundColor: 'rgba(6, 7, 11, 0.72)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    <MapPin className="h-3 w-3 text-[#ff7e36]" />
                    <span>Bengaluru, India</span>
                  </div>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 font-mono-tech text-xs">
                <div>
                  <dt className="text-[#9aa4b8]">EXPERIENCE</dt>
                  <dd className="mt-0.5 text-[#f2f5fa]">SWE · Autodesk</dd>
                  <dd className="mt-0.5 text-[#b4bfd4]">Prev: SWE II · Pepper Square</dd>
                </div>
                <div>
                  <dt className="text-[#9aa4b8]">EDUCATION</dt>
                  <dd className="mt-0.5 text-[#f2f5fa]">M.Tech · IIT Kharagpur</dd>
                  <dd className="mt-0.5 text-[#b4bfd4]">B.Tech · IIT Gandhinagar</dd>
                </div>
              </dl>

              <div
                className="mt-4 border-t pt-3.5"
                style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
              >
                <div className="mb-2 flex items-center justify-between font-mono-tech text-xs text-[#9aa4b8]">
                  <span>LIVE DEPLOYMENTS</span>
                  <a
                    href="#services"
                    onClick={(e) => navigateTo(e, 'services')}
                    className="text-[#ff7e36] hover:underline"
                  >
                    Inspect all 5 →
                  </a>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {FLAGSHIP_SYSTEMS.map((name) => (
                    <a
                      key={name}
                      href="#services"
                      onClick={(e) => navigateTo(e, 'services')}
                      className="rounded border px-2 py-1 font-mono-tech text-xs text-[#c4cde0] transition-colors hover:border-[#62b6ff]/60 hover:text-[#f2f5fa]"
                      style={{
                        borderColor: 'rgba(232, 238, 250, 0.1)',
                        backgroundColor: 'rgba(6, 7, 11, 0.55)',
                      }}
                    >
                      {name}
                    </a>
                  ))}
                </div>
              </div>
            </SpatialTiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
