import React from 'react';
import { GraduationCap, Award } from 'lucide-react';

interface CredentialItem {
  title: string;
  description: string;
}

interface CredentialGroup {
  category: string;
  icon: React.ReactNode;
  items: CredentialItem[];
}

const MODULES: CredentialGroup[] = [
  {
    category: 'Education',
    icon: <GraduationCap className="h-4 w-4 text-[#62b6ff]" />,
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
    category: 'Academic Leadership',
    icon: <Award className="h-4 w-4 text-[#ff7e36]" />,
    items: [
      {
        title: 'Departmental Postgraduate Representative',
        description: 'Material Science Center, IIT Kharagpur (Aug 2023 - July 2024)',
      },
    ],
  },
];

export function AuxiliaryModules({ inFlight = false }: { inFlight?: boolean }) {
  return (
    <section
      id="auxiliary-modules"
      data-section="auxiliary-modules"
      tabIndex={-1}
      className={`section-band scroll-mt-20 px-6 focus:outline-none md:px-12 lg:px-16 ${
        inFlight ? 'py-5' : 'py-24'
      }`}
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12">
          <h2 className="font-display-3d text-3xl font-bold text-[#f2f5fa] md:text-4xl">
            Academic Background &amp; Leadership
          </h2>
          <div className="section-heading-rule mt-3" />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {MODULES.map((module) => (
            <div
              key={module.category}
              className="spatial-plate scroll-elevation-reveal flex h-full flex-col rounded-lg p-6 md:p-7"
            >
              <div className="flex items-center gap-2.5 border-b pb-4" style={{ borderColor: 'rgba(232, 238, 250, 0.08)' }}>
                {module.icon}
                <h3 className="font-display-3d text-xl font-bold text-[#f2f5fa]">
                  {module.category}
                </h3>
              </div>

              <div className="mt-5 space-y-4">
                {module.items.map((item, i) => (
                  <div
                    key={i}
                    className="rounded-md border p-4 transition-colors hover:border-[#62b6ff]/45"
                    style={{
                      borderColor: 'rgba(232, 238, 250, 0.08)',
                      backgroundColor: 'rgba(6, 7, 11, 0.55)',
                    }}
                  >
                    <div className="text-base font-semibold text-[#f2f5fa]">{item.title}</div>
                    <div className="mt-1 font-mono-tech text-xs text-[#b4bfd4]">
                      {item.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
