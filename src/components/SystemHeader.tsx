import React from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  MapPin,
  Layers,
  Activity,
  Waves,
  Play,
  Square,
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { SpatialTiltCard } from './SpatialTiltCard';
import { ENV } from '../utils/env';
import type { TerrainPreset, TerrainTelemetry } from './TerrainCanvas';

interface SystemHeaderProps {
  preset: TerrainPreset;
  onPresetChange: (preset: TerrainPreset) => void;
  telemetry: TerrainTelemetry;
  motionEnabled: boolean;
  inFlight?: boolean;
  autoFly?: boolean;
  onToggleAutoFly?: () => void;
  onTriggerShockwave?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

const PRESETS: { id: TerrainPreset; label: string; detail: string }[] = [
  { id: 'manifold', label: 'Calm Waves', detail: 'Smooth rolling 3D terrain' },
  { id: 'seismic', label: 'High Energy', detail: 'Tall, fast-moving peaks' },
  { id: 'orbit', label: 'Minimal Grid', detail: 'Subtle, low-profile lines' },
];

const FLAGSHIP_SYSTEMS = ['CipherForm', 'ConvertZone', 'Budget Beam'];

export function SystemHeader({
  preset,
  onPresetChange,
  telemetry,
  motionEnabled,
  inFlight = false,
  autoFly = false,
  onToggleAutoFly,
  onTriggerShockwave,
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
      id={inFlight ? undefined : 'hero'}
      data-section="hero"
      className="section-band relative flex min-h-[94vh] items-center px-6 pb-16 pt-28 md:px-12 lg:px-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Stack (7 columns) */}
          <div className="lg:col-span-7">
            <h1
              className="font-display-3d text-[#f2f5fa] font-extrabold"
              style={{
                fontSize: 'clamp(2.85rem, 7vw, 5.6rem)',
                lineHeight: 0.94,
              }}
            >
              SHLOK RAMTEKE
            </h1>

            <p className="mt-4 font-mono-tech text-sm font-medium tracking-wide text-[#ff7e36] md:text-base">
              Agentic AI Engineer — Multi-Agent Systems &amp; RAG
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#c4cde0] md:text-lg">
              Obsessed with autonomous multi-agent systems, sharp RAG retrieval, LLM reasoning
              loops, and shipping fast production AI platforms from Bengaluru, India.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5">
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
                  {autoFly ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 text-[#62b6ff]" />}
                  <span>{autoFly ? 'Stop Tour' : 'Auto-Fly 3D'}</span>
                </button>
              )}

              <a
                href={ENV.GITHUB_PROFILE_URL || 'https://github.com/ShlokRamteke'}
                target="_blank"
                rel="noopener noreferrer"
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

            {/* Interactive Three.js 3D Background Controls */}
            <div className="spatial-plate mt-9 rounded-lg p-4 md:p-5">
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b pb-3"
                style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
              >
                <div className="flex items-center gap-2 font-mono-tech text-xs text-[#f2f5fa]">
                  <Layers className="h-3.5 w-3.5 text-[#62b6ff]" />
                  <span>3D Background Style</span>
                </div>

                <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs text-[#9aa4b8]">
                  <span>Move cursor or click background to interact</span>
                  {onTriggerShockwave && (
                    <button
                      type="button"
                      onClick={onTriggerShockwave}
                      className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs text-[#62b6ff] transition-colors hover:border-[#ff7e36]/60 hover:text-[#ff7e36]"
                      style={{
                        borderColor: 'rgba(98, 182, 255, 0.35)',
                        backgroundColor: 'rgba(98, 182, 255, 0.1)',
                      }}
                    >
                      <Waves className="h-3 w-3" />
                      <span>Send Wave</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="3D terrain preset">
                {PRESETS.map((item) => {
                  const active = preset === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onPresetChange(item.id)}
                      className="flex flex-1 min-w-[140px] flex-col items-start rounded-md border px-3 py-2 text-left transition-all"
                      style={{
                        borderColor: active
                          ? 'rgba(255, 126, 54, 0.65)'
                          : 'rgba(232, 238, 250, 0.09)',
                        backgroundColor: active
                          ? 'rgba(255, 126, 54, 0.14)'
                          : 'rgba(6, 7, 11, 0.55)',
                      }}
                    >
                      <span
                        className="font-mono-tech text-xs font-medium"
                        style={{ color: active ? '#fff4ec' : '#c4cde0' }}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-xs text-[#9aa4b8]">{item.detail}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Spatial Operator Portrait Monolith (5 columns) */}
          <div className="lg:col-span-5">
            <SpatialTiltCard disabled={!motionEnabled} maxTiltDeg={5} className="group overflow-hidden rounded-lg p-4">
              {/* Prominent Portrait Stage */}
              <div
                className="relative h-56 w-full overflow-hidden rounded-md border sm:h-64"
                style={{ borderColor: 'rgba(255, 126, 54, 0.35)', backgroundColor: '#06070b' }}
              >
                <ImageWithFallback
                  src="/photo.jpeg"
                  alt="Shlok Ramteke"
                  className="h-full w-full object-cover object-[50%_34%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />

                {/* Subtle top + bottom vignette integrating bright outdoor photo into dark plate */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(6, 7, 11, 0.42) 0%, transparent 24%, transparent 48%, rgba(12, 16, 25, 0.6) 76%, rgba(12, 16, 25, 0.96) 100%)',
                  }}
                />

                {/* Crisp 1px architectural corner reticles */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-[#ff7e36]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-[#62b6ff]"
                />

                {/* Floating live status & location overlay */}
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

              <dl
                className="mt-4 grid grid-cols-2 gap-3 font-mono-tech text-xs"
              >
                <div>
                  <dt className="text-[#9aa4b8]">COORDS</dt>
                  <dd className="mt-0.5 text-[#f2f5fa]">12.97° N, 77.59° E</dd>
                </div>
                <div>
                  <dt className="text-[#9aa4b8]">EXPERIENCE</dt>
                  <dd className="mt-0.5 text-[#f2f5fa]">SWE · Autodesk</dd>
                </div>
                <div>
                  <dt className="text-[#9aa4b8]">EDUCATION</dt>
                  <dd className="mt-0.5 text-[#f2f5fa]">M.Tech · IIT Kharagpur</dd>
                  <dd className="mt-0.5 text-[#c4cde0]">B.Tech · IIT Gandhinagar</dd>
                </div>
                <div>
                  <dt className="text-[#9aa4b8]">FOCUS</dt>
                  <dd className="mt-0.5 flex items-center gap-1 text-[#62b6ff]">
                    <Activity className="h-3 w-3" />
                    <span>LangGraph · RAG</span>
                  </dd>
                </div>
              </dl>

              {/* Quick Shipped Systems Anchor */}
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
