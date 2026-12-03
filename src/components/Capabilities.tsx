import React, { useState } from 'react';
import {
  Sparkles,
  Database,
  Code,
  Cloud,
  ArrowUpRight,
  RotateCcw,
  GitBranch,
} from 'lucide-react';

type DomainId = 'agentic' | 'rag' | 'fullstack' | 'cloud';

interface HubDef {
  id: DomainId;
  label: string;
  shortLabel: string;
  accent: string;
  x: number;
  y: number;
  icon: React.ReactNode;
}

interface SkillNode {
  name: string;
  domain: DomainId;
  version?: string;
  x: number;
  y: number;
  shippedIn: string[];
  note: string;
}

interface ProofAnchor {
  id: string;
  label: string;
  kind: 'role' | 'project';
  meta: string;
  targetSection: 'experience' | 'services';
  externalUrl?: string;
  x: number;
  y: number;
}

const HUBS: HubDef[] = [
  {
    id: 'agentic',
    label: 'Agentic AI & Orchestration',
    shortLabel: 'Agentic AI',
    accent: '#ff7e36',
    x: 125,
    y: 38,
    icon: <Sparkles className="h-3.5 w-3.5 text-[#ff7e36]" />,
  },
  {
    id: 'rag',
    label: 'RAG & Vector Architecture',
    shortLabel: 'RAG & Vectors',
    accent: '#62b6ff',
    x: 375,
    y: 38,
    icon: <Database className="h-3.5 w-3.5 text-[#62b6ff]" />,
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & Systems',
    shortLabel: 'Full-Stack',
    accent: '#ff7e36',
    x: 625,
    y: 38,
    icon: <Code className="h-3.5 w-3.5 text-[#ff7e36]" />,
  },
  {
    id: 'cloud',
    label: 'Cloud & CI/CD Infra',
    shortLabel: 'Cloud & CI/CD',
    accent: '#62b6ff',
    x: 875,
    y: 38,
    icon: <Cloud className="h-3.5 w-3.5 text-[#62b6ff]" />,
  },
];

const PROOF_ANCHORS: ProofAnchor[] = [
  {
    id: 'Autodesk',
    label: 'Autodesk',
    kind: 'role',
    meta: 'SWE · May 2026–Present',
    targetSection: 'experience',
    x: 135,
    y: 428,
  },
  {
    id: 'Pepper Square',
    label: 'Pepper Square',
    kind: 'role',
    meta: 'SWE II · 2024–2026',
    targetSection: 'experience',
    x: 255,
    y: 476,
  },
  {
    id: 'CipherForm',
    label: 'CipherForm',
    kind: 'project',
    meta: 'Live · Zero-Knowledge RAG',
    targetSection: 'services',
    externalUrl: 'https://cipherforms.vercel.app',
    x: 380,
    y: 428,
  },
  {
    id: 'ConvertZone',
    label: 'ConvertZone',
    kind: 'project',
    meta: 'Live · WASM Media Suite',
    targetSection: 'services',
    externalUrl: 'https://convertzone.vercel.app/',
    x: 500,
    y: 476,
  },
  {
    id: 'Budget Beam',
    label: 'Budget Beam',
    kind: 'project',
    meta: 'Live · Drizzle Finance',
    targetSection: 'services',
    externalUrl: 'https://budget-beam-buddy.vercel.app/',
    x: 625,
    y: 428,
  },
  {
    id: 'The Inkling',
    label: 'The Inkling',
    kind: 'project',
    meta: 'Live · Full-Stack Blog',
    targetSection: 'services',
    externalUrl: 'https://inklings-tech.netlify.app/',
    x: 745,
    y: 476,
  },
  {
    id: 'Game Manager',
    label: 'Game Manager',
    kind: 'project',
    meta: 'Live · Collection App',
    targetSection: 'services',
    externalUrl: 'https://mygamemanager.netlify.app/',
    x: 870,
    y: 428,
  },
];

const SKILLS: SkillNode[] = [
  // Agentic AI (7) — centered around x=125
  {
    name: 'LangGraph',
    domain: 'agentic',
    x: 102,
    y: 94,
    shippedIn: ['Pepper Square'],
    note: 'Stateful multi-agent execution graphs with cyclical reasoning and deterministic handoffs.',
  },
  {
    name: 'Multi-Agent Systems',
    domain: 'agentic',
    x: 132,
    y: 138,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Coordinated planner, retriever, and evaluator agents across QA and production workflows.',
  },
  {
    name: 'Autonomous Agents',
    domain: 'agentic',
    x: 112,
    y: 182,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Self-directed task orchestration for test management, docs, and workflow execution.',
  },
  {
    name: 'Tool Calling',
    domain: 'agentic',
    x: 148,
    y: 226,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Structured schema-validated tool invocation bridging LLMs to internal APIs and CI pipelines.',
  },
  {
    name: 'LangChain',
    domain: 'agentic',
    x: 102,
    y: 270,
    shippedIn: ['Pepper Square'],
    note: 'Composable prompt chains, memory buffers, and document retrieval pipelines.',
  },
  {
    name: 'Gemini & OpenAI API',
    domain: 'agentic',
    x: 132,
    y: 314,
    shippedIn: ['Autodesk', 'Pepper Square', 'CipherForm'],
    note: 'Streaming SSE inference, structured outputs, and RAG citation grounding.',
  },
  {
    name: 'Guardrails & Evals',
    domain: 'agentic',
    x: 115,
    y: 358,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Automated output verification and regression eval loops keeping production agents reliable.',
  },

  // RAG & Vectors (7) — centered around x=375
  {
    name: 'Advanced RAG',
    domain: 'rag',
    x: 352,
    y: 94,
    shippedIn: ['Autodesk', 'Pepper Square', 'CipherForm'],
    note: 'End-to-end document grounding, query rewriting, and streaming citation synthesis.',
  },
  {
    name: 'Hybrid Search',
    domain: 'rag',
    x: 398,
    y: 138,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Combining lexical BM25 keyword matching with dense vector similarity for crisp recall.',
  },
  {
    name: 'pgvector',
    domain: 'rag',
    x: 350,
    y: 182,
    shippedIn: ['Pepper Square'],
    note: 'Relational + vector similarity indexing directly inside PostgreSQL.',
  },
  {
    name: 'OpenSearch',
    domain: 'rag',
    x: 400,
    y: 226,
    shippedIn: ['Autodesk'],
    note: 'Distributed semantic & keyword retrieval powering internal engineering knowledge search.',
  },
  {
    name: 'ChromaDB',
    domain: 'rag',
    x: 352,
    y: 270,
    shippedIn: ['Pepper Square'],
    note: 'Fast local & production vector store for enterprise document-grounded AI chatbots.',
  },
  {
    name: 'Pinecone',
    domain: 'rag',
    x: 398,
    y: 314,
    shippedIn: ['Pepper Square'],
    note: 'Managed high-scale vector indexing for low-latency similarity lookups.',
  },
  {
    name: 'Embeddings',
    domain: 'rag',
    x: 375,
    y: 358,
    shippedIn: ['Autodesk', 'Pepper Square', 'CipherForm'],
    note: 'Chunking strategies and semantic vector representations tuned for retrieval precision.',
  },

  // Full-Stack & Systems (7) — centered around x=625
  {
    name: 'TypeScript',
    domain: 'fullstack',
    x: 602,
    y: 94,
    shippedIn: ['ConvertZone', 'Pepper Square'],
    note: 'End-to-end type safety across browser WebAssembly pipelines and backend APIs.',
  },
  {
    name: 'Python',
    domain: 'fullstack',
    x: 648,
    y: 138,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Core language for GenAI tooling, Django backends, STLC automation, and agent pipelines.',
  },
  {
    name: 'Next.js',
    domain: 'fullstack',
    version: '14.x',
    x: 600,
    y: 182,
    shippedIn: ['ConvertZone', 'Budget Beam', 'The Inkling', 'Pepper Square'],
    note: 'Production full-stack React framework driving live SaaS and media tools.',
  },
  {
    name: 'React',
    domain: 'fullstack',
    version: '18.x',
    x: 650,
    y: 226,
    shippedIn: ['Autodesk', 'Pepper Square', 'CipherForm', 'ConvertZone', 'The Inkling', 'Game Manager'],
    note: 'Modular component architectures across internal AI dashboards and consumer apps.',
  },
  {
    name: 'Node.js',
    domain: 'fullstack',
    x: 602,
    y: 270,
    shippedIn: ['CipherForm', 'The Inkling', 'Game Manager', 'Pepper Square'],
    note: 'High-throughput API servers, SSE streaming endpoints, and webhook processors.',
  },
  {
    name: 'Django',
    domain: 'fullstack',
    x: 648,
    y: 314,
    shippedIn: ['Autodesk'],
    note: 'Python web backend powering multi-platform internal GenAI & QA engineering workflows.',
  },
  {
    name: 'WebAssembly',
    domain: 'fullstack',
    x: 625,
    y: 358,
    shippedIn: ['ConvertZone'],
    note: 'Client-side FFmpeg WASM execution transforming 4K media right in the browser.',
  },

  // Cloud & CI/CD Infra (7) — centered around x=875
  {
    name: 'PostgreSQL',
    domain: 'cloud',
    x: 852,
    y: 94,
    shippedIn: ['Budget Beam', 'Pepper Square'],
    note: 'ACID relational persistence and typed schemas for financial and AI workloads.',
  },
  {
    name: 'MongoDB',
    domain: 'cloud',
    x: 898,
    y: 138,
    shippedIn: ['Autodesk', 'CipherForm', 'The Inkling'],
    note: 'Flexible document storage for encrypted form payloads, blogs, and engineering metadata.',
  },
  {
    name: 'Supabase',
    domain: 'cloud',
    x: 850,
    y: 182,
    shippedIn: ['Pepper Square'],
    note: 'Managed Postgres, auth, and realtime backend primitives.',
  },
  {
    name: 'Drizzle ORM',
    domain: 'cloud',
    x: 898,
    y: 226,
    shippedIn: ['Budget Beam'],
    note: 'Type-safe SQL queries delivering 30% faster expense data retrieval.',
  },
  {
    name: 'Docker',
    domain: 'cloud',
    x: 852,
    y: 270,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Containerized services and reproducible multi-platform environments.',
  },
  {
    name: 'Jenkins',
    domain: 'cloud',
    x: 898,
    y: 314,
    shippedIn: ['Autodesk'],
    note: 'Automated STLC test execution and CI/CD pipelines across macOS, Windows, browser, and API.',
  },
  {
    name: 'AWS',
    domain: 'cloud',
    x: 875,
    y: 358,
    shippedIn: ['Autodesk', 'Pepper Square'],
    note: 'Cloud infrastructure, microservices deployment, and pipeline automation.',
  },
];

function bezierPath(x1: number, y1: number, x2: number, y2: number): string {
  const cy = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${y2}`;
}

interface CapabilitiesProps {
  inFlight?: boolean;
  onNodePulse?: () => void;
  onNavigateSection?: (sectionId: string) => void;
}

export function Capabilities({
  inFlight = false,
  onNodePulse,
  onNavigateSection,
}: CapabilitiesProps) {
  const [selectedSkill, setSelectedSkill] = useState<string>('Advanced RAG');
  const [selectedHub, setSelectedHub] = useState<DomainId | null>(null);
  const [selectedProof, setSelectedProof] = useState<string | null>(null);

  const activeSkillObj = SKILLS.find((s) => s.name === selectedSkill) || SKILLS[0];

  const isSkillLit = (skill: SkillNode) => {
    if (selectedProof) return skill.shippedIn.includes(selectedProof);
    if (selectedHub) return skill.domain === selectedHub;
    return skill.name === selectedSkill;
  };

  const isProofLit = (proofId: string) => {
    if (selectedProof) return selectedProof === proofId;
    if (selectedHub) {
      return SKILLS.some((s) => s.domain === selectedHub && s.shippedIn.includes(proofId));
    }
    return activeSkillObj.shippedIn.includes(proofId);
  };

  const isHubLit = (hubId: DomainId) => {
    if (selectedHub) return selectedHub === hubId;
    if (selectedProof) {
      return SKILLS.some((s) => s.domain === hubId && s.shippedIn.includes(selectedProof));
    }
    return activeSkillObj.domain === hubId;
  };

  const selectSkill = (name: string) => {
    setSelectedProof(null);
    setSelectedHub(null);
    setSelectedSkill(name);
    onNodePulse?.();
  };

  const selectHub = (hubId: DomainId | null) => {
    setSelectedProof(null);
    setSelectedHub((prev) => (prev === hubId ? null : hubId));
    onNodePulse?.();
  };

  const selectProof = (proofId: string) => {
    setSelectedHub(null);
    setSelectedProof((prev) => (prev === proofId ? null : proofId));
    onNodePulse?.();
  };

  const litSkills = SKILLS.filter(isSkillLit);
  const litProofs = PROOF_ANCHORS.filter((p) => isProofLit(p.id));
  const activeProofObj = selectedProof
    ? PROOF_ANCHORS.find((p) => p.id === selectedProof) || null
    : null;
  const activeHubObj = selectedHub ? HUBS.find((h) => h.id === selectedHub) || null : null;

  return (
    <section
      id="capabilities"
      data-section="capabilities"
      tabIndex={-1}
      className={`section-band scroll-mt-20 px-6 focus:outline-none md:px-12 lg:px-16 ${
        inFlight ? 'py-5' : 'py-20'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header + Hub Filter Controls */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display-3d text-3xl font-bold text-[#f2f5fa] md:text-4xl">
              Skills &amp; Tech Stack
            </h2>
            <div className="section-heading-rule mt-2.5" />
            <p className="mt-2 font-mono-tech text-xs text-[#9aa4b8]">
              Click any skill or project to trace where it was shipped
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              className="flex flex-wrap gap-1 rounded-md border p-1"
              style={{
                borderColor: 'rgba(232, 238, 250, 0.1)',
                backgroundColor: 'rgba(12, 16, 25, 0.78)',
              }}
              role="group"
              aria-label="Filter constellation by domain hub"
            >
              {HUBS.map((hub) => {
                const active = selectedHub === hub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => selectHub(hub.id)}
                    className="inline-flex items-center gap-1.5 rounded px-2.5 py-1 font-mono-tech text-xs transition-colors"
                    style={{
                      backgroundColor: active ? 'rgba(255, 126, 54, 0.16)' : 'transparent',
                      color: active ? '#fff4ec' : '#b4bfd4',
                    }}
                  >
                    {hub.icon}
                    <span>{hub.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {(selectedHub || selectedProof) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedHub(null);
                  setSelectedProof(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono-tech text-xs text-[#62b6ff] transition-colors hover:border-[#62b6ff]"
                style={{
                  borderColor: 'rgba(98, 182, 255, 0.35)',
                  backgroundColor: 'rgba(12, 16, 25, 0.78)',
                }}
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Interactive Constellation + Proof Inspector */}
        <div className="grid items-stretch gap-5 lg:grid-cols-12">
          {/* Desktop Vector Constellation Graph (hidden on small screens) */}
          <div className="hidden lg:block lg:col-span-8">
            <div
              className="spatial-plate relative h-[500px] w-full overflow-hidden rounded-lg"
              aria-label="Interactive skill and project dependency graph"
            >
              {/* Vector Threads SVG */}
              <svg
                viewBox="0 0 1000 500"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Resting ghost threads from Hubs to Skills */}
                {SKILLS.map((skill) => {
                  const hub = HUBS.find((h) => h.id === skill.domain)!;
                  const lit = isSkillLit(skill);
                  return (
                    <path
                      key={`h-${skill.name}`}
                      d={bezierPath(hub.x, hub.y + 16, skill.x, skill.y - 12)}
                      fill="none"
                      stroke={lit ? hub.accent : 'rgba(232, 238, 250, 0.08)'}
                      strokeWidth={lit ? 1.8 : 0.9}
                      strokeOpacity={lit ? 0.85 : 1}
                      className={lit ? 'constellation-thread-active' : ''}
                    />
                  );
                })}

                {/* Active & Ghost threads from Skills to Proof Anchors */}
                {SKILLS.map((skill) => {
                  const skillLit = isSkillLit(skill);
                  return skill.shippedIn.map((proofId) => {
                    const anchor = PROOF_ANCHORS.find((p) => p.id === proofId);
                    if (!anchor) return null;
                    const proofLit = isProofLit(proofId);
                    const bothLit = skillLit && proofLit;
                    if (!bothLit && (selectedHub || selectedProof || selectedSkill)) {
                      return (
                        <path
                          key={`p-${skill.name}-${proofId}`}
                          d={bezierPath(skill.x, skill.y + 12, anchor.x, anchor.y - 16)}
                          fill="none"
                          stroke="rgba(232, 238, 250, 0.035)"
                          strokeWidth="0.7"
                        />
                      );
                    }
                    return (
                      <path
                        key={`p-${skill.name}-${proofId}`}
                        d={bezierPath(skill.x, skill.y + 12, anchor.x, anchor.y - 16)}
                        fill="none"
                        stroke={anchor.kind === 'role' ? '#ff7e36' : '#62b6ff'}
                        strokeWidth="1.9"
                        strokeOpacity="0.88"
                        className="constellation-thread-active"
                      />
                    );
                  });
                })}
              </svg>

              {/* Row 1: 4 Domain Hubs */}
              {HUBS.map((hub) => {
                const lit = isHubLit(hub.id);
                const active = selectedHub === hub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => selectHub(hub.id)}
                    style={{
                      left: `${hub.x / 10}%`,
                      top: `${hub.y / 5}%`,
                      transform: 'translate(-50%, -50%)',
                      borderColor: active
                        ? hub.accent
                        : lit
                        ? 'rgba(232, 238, 250, 0.3)'
                        : 'rgba(232, 238, 250, 0.09)',
                      backgroundColor: active
                        ? 'rgba(255, 126, 54, 0.16)'
                        : 'rgba(6, 7, 11, 0.85)',
                      opacity: lit ? 1 : 0.45,
                    }}
                    className="absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 font-mono-tech text-xs font-medium text-[#f2f5fa] transition-all hover:scale-105"
                  >
                    {hub.icon}
                    <span>{hub.shortLabel}</span>
                  </button>
                );
              })}

              {/* Rows 2-4: 28 Skill Nodes */}
              {SKILLS.map((skill) => {
                const lit = isSkillLit(skill);
                const isSelected =
                  !selectedHub && !selectedProof && selectedSkill === skill.name;
                return (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => selectSkill(skill.name)}
                    onMouseEnter={() => {
                      if (!selectedHub && !selectedProof) {
                        setSelectedSkill(skill.name);
                        onNodePulse?.();
                      }
                    }}
                    style={{
                      left: `${skill.x / 10}%`,
                      top: `${skill.y / 5}%`,
                      transform: 'translate(-50%, -50%)',
                      borderColor: isSelected
                        ? '#ff7e36'
                        : lit
                        ? 'rgba(98, 182, 255, 0.65)'
                        : 'rgba(232, 238, 250, 0.1)',
                      backgroundColor: isSelected
                        ? 'rgba(255, 126, 54, 0.22)'
                        : lit
                        ? 'rgba(98, 182, 255, 0.14)'
                        : 'rgba(6, 7, 11, 0.78)',
                      color: lit ? '#f2f5fa' : '#7f8ca6',
                      opacity: lit ? 1 : 0.42,
                    }}
                    className="absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono-tech text-xs transition-all hover:scale-105 hover:opacity-100"
                  >
                    <span>{skill.name}</span>
                    {skill.version && (
                      <span className="text-[#9aa4b8]">{skill.version}</span>
                    )}
                  </button>
                );
              })}

              {/* Row 5: 7 Real Shipped Proof Anchors */}
              {PROOF_ANCHORS.map((anchor) => {
                const lit = isProofLit(anchor.id);
                const active = selectedProof === anchor.id;
                const accent = anchor.kind === 'role' ? '#ff7e36' : '#62b6ff';
                return (
                  <button
                    key={anchor.id}
                    type="button"
                    onClick={() => selectProof(anchor.id)}
                    style={{
                      left: `${anchor.x / 10}%`,
                      top: `${anchor.y / 5}%`,
                      transform: 'translate(-50%, -50%)',
                      borderColor: active
                        ? accent
                        : lit
                        ? 'rgba(232, 238, 250, 0.38)'
                        : 'rgba(232, 238, 250, 0.1)',
                      backgroundColor: active
                        ? 'rgba(255, 126, 54, 0.18)'
                        : lit
                        ? 'rgba(12, 16, 25, 0.92)'
                        : 'rgba(6, 7, 11, 0.72)',
                      opacity: lit ? 1 : 0.42,
                    }}
                    className="absolute inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 py-1.5 font-mono-tech text-xs font-medium text-[#f2f5fa] transition-all hover:scale-105"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    <span>{anchor.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet Interactive Stack Explorer (< lg) */}
          <div className="space-y-4 lg:hidden">
            <div className="spatial-plate rounded-lg p-4">
              <div className="mb-2.5 font-mono-tech text-xs text-[#9aa4b8]">
                SHIPPED IN (TAP TO FILTER SKILLS)
              </div>
              <div className="flex flex-wrap gap-1.5">
                {PROOF_ANCHORS.map((anchor) => {
                  const active = selectedProof === anchor.id;
                  return (
                    <button
                      key={anchor.id}
                      type="button"
                      onClick={() => selectProof(anchor.id)}
                      className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono-tech text-xs transition-colors"
                      style={{
                        borderColor: active
                          ? '#ff7e36'
                          : 'rgba(232, 238, 250, 0.12)',
                        backgroundColor: active
                          ? 'rgba(255, 126, 54, 0.16)'
                          : 'rgba(6, 7, 11, 0.6)',
                        color: active ? '#fff4ec' : '#c4cde0',
                      }}
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{
                          backgroundColor: anchor.kind === 'role' ? '#ff7e36' : '#62b6ff',
                        }}
                      />
                      <span>{anchor.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="spatial-plate rounded-lg p-4">
              <div className="mb-3 font-mono-tech text-xs text-[#9aa4b8]">
                STACK NODES ({SKILLS.filter((s) => (!selectedHub || s.domain === selectedHub) && (!selectedProof || s.shippedIn.includes(selectedProof))).length})
              </div>
              <div className="flex flex-wrap gap-2">
                {SKILLS.filter(
                  (s) =>
                    (!selectedHub || s.domain === selectedHub) &&
                    (!selectedProof || s.shippedIn.includes(selectedProof))
                ).map((skill) => {
                  const active = !selectedHub && !selectedProof && selectedSkill === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => selectSkill(skill.name)}
                      className="rounded-full border px-3 py-1.5 font-mono-tech text-xs transition-colors"
                      style={{
                        borderColor: active
                          ? '#ff7e36'
                          : 'rgba(98, 182, 255, 0.35)',
                        backgroundColor: active
                          ? 'rgba(255, 126, 54, 0.18)'
                          : 'rgba(6, 7, 11, 0.65)',
                        color: '#f2f5fa',
                      }}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Live Proof Inspector (4 columns) */}
          <div className="lg:col-span-4">
            <div className="spatial-plate flex h-full flex-col justify-between rounded-lg p-5 md:p-6">
              <div>
                <div
                  className="flex items-center justify-between border-b pb-3 font-mono-tech text-xs text-[#9aa4b8]"
                  style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
                >
                  <span className="inline-flex items-center gap-1.5 text-[#62b6ff]">
                    <GitBranch className="h-3.5 w-3.5" />
                    <span>
                      {activeProofObj
                        ? 'PROOF TRACE'
                        : activeHubObj
                        ? 'DOMAIN HUB'
                        : 'NODE TELEMETRY'}
                    </span>
                  </span>
                  <span className="text-[#34d399]">ACTIVE</span>
                </div>

                {activeProofObj ? (
                  <>
                    <h3 className="mt-4 font-display-3d text-2xl font-bold text-[#f2f5fa]">
                      {activeProofObj.label}
                    </h3>
                    <div className="mt-1 font-mono-tech text-xs text-[#ff7e36]">
                      {activeProofObj.meta}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#c4cde0]">
                      Wired to {litSkills.length} production capabilities across your stack. Click
                      any highlighted node to inspect its architectural role.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {litSkills.map((s) => (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => selectSkill(s.name)}
                          className="rounded-full border px-2.5 py-1 font-mono-tech text-xs text-[#f2f5fa] hover:border-[#ff7e36]"
                          style={{
                            borderColor: 'rgba(98, 182, 255, 0.4)',
                            backgroundColor: 'rgba(6, 7, 11, 0.65)',
                          }}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  </>
                ) : activeHubObj ? (
                  <>
                    <h3 className="mt-4 font-display-3d text-2xl font-bold text-[#f2f5fa]">
                      {activeHubObj.label}
                    </h3>
                    <div className="mt-1 font-mono-tech text-xs text-[#62b6ff]">
                      {litSkills.length} stack nodes · {litProofs.length} deployments &amp; roles
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {litSkills.map((s) => (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => selectSkill(s.name)}
                          className="rounded-full border px-2.5 py-1 font-mono-tech text-xs text-[#f2f5fa] hover:border-[#ff7e36]"
                          style={{
                            borderColor: 'rgba(255, 126, 54, 0.45)',
                            backgroundColor: 'rgba(6, 7, 11, 0.65)',
                          }}
                        >
                          {s.name}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <h3 className="font-display-3d text-2xl font-bold text-[#f2f5fa]">
                        {activeSkillObj.name}
                      </h3>
                      {activeSkillObj.version && (
                        <span className="font-mono-tech text-xs text-[#62b6ff]">
                          v{activeSkillObj.version}
                        </span>
                      )}
                    </div>
                    <div className="mt-1 font-mono-tech text-xs text-[#ff7e36]">
                      {HUBS.find((h) => h.id === activeSkillObj.domain)?.label}
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#c4cde0]">
                      {activeSkillObj.note}
                    </p>
                  </>
                )}
              </div>

              {/* Shipped In Proof Cards */}
              <div
                className="mt-5 border-t pt-4"
                style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}
              >
                <div className="mb-2.5 font-mono-tech text-xs text-[#9aa4b8]">
                  SHIPPED IN ({litProofs.length})
                </div>
                <div className="max-h-[210px] space-y-2 overflow-y-auto pr-1">
                  {litProofs.map((proof) => (
                    <div
                      key={proof.id}
                      className="flex items-center justify-between gap-2 rounded-md border px-3 py-2"
                      style={{
                        borderColor: 'rgba(232, 238, 250, 0.1)',
                        backgroundColor: 'rgba(6, 7, 11, 0.6)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => selectProof(proof.id)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <div className="truncate text-sm font-medium text-[#f2f5fa]">
                          {proof.label}
                        </div>
                        <div className="truncate font-mono-tech text-xs text-[#9aa4b8]">
                          {proof.meta}
                        </div>
                      </button>
                      {proof.externalUrl ? (
                        <a
                          href={proof.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${proof.label} live deployment`}
                          className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#62b6ff] hover:text-[#ff7e36]"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <a
                          href={`#${proof.targetSection}`}
                          onClick={(e) => {
                            if (onNavigateSection) {
                              e.preventDefault();
                              onNavigateSection(proof.targetSection);
                            }
                          }}
                          className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#ff7e36] hover:underline"
                        >
                          <span>Inspect</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
