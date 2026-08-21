import React, { useEffect } from 'react';
import { SystemHeader } from './components/SystemHeader';
import { AtAGlance } from './components/AtAGlance';
import { Capabilities } from './components/Capabilities';
import { ExecutionLog } from './components/ExecutionLog';
import { RunningServices } from './components/RunningServices';
import { AuxiliaryModules } from './components/AuxiliaryModules';
import { Contact } from './components/Contact';
import { SystemFooter } from './components/SystemFooter';
import { ScrollProgress } from './components/ScrollProgress';
import { NavigationDock } from './components/NavigationDock';
import { MetaTags } from './components/MetaTags';
import { startVisitorTracking } from './utils/visitorTracking';

export default function App() {
  useEffect(() => startVisitorTracking(), []);

  useEffect(() => {
    const w = window as Window & {
      gtag?: (...args: unknown[]) => void;
    };

    const trackSectionEvent = (
      eventName: 'section_view' | 'section_click' | 'button_click',
      sectionId: string,
      extras?: Record<string, string>
    ) => {
      if (!w.gtag) return;
      w.gtag('event', eventName, {
        section_id: sectionId,
        section_name: sectionId.replace(/-/g, ' '),
        ...extras,
      });
    };

    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
    const viewedSections = new Set<string>();

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sectionId = entry.target.id;
          if (!sectionId || viewedSections.has(sectionId)) return;

          viewedSections.add(sectionId);
          trackSectionEvent('section_view', sectionId);
        });
      },
      {
        threshold: 0.45,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));

    const handleSectionClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const interactiveElement = target.closest('a,button,input,textarea,select,[role="button"]');
      if (!interactiveElement) return;

      const parentSection = interactiveElement.closest('section[id]');
      if (!parentSection?.id) return;

      const elementTag = interactiveElement.tagName.toLowerCase();
      const elementLabel =
        interactiveElement.getAttribute('aria-label') ||
        interactiveElement.textContent?.trim().slice(0, 80) ||
        'unlabeled';

      trackSectionEvent('section_click', parentSection.id, {
        element_tag: elementTag,
        element_label: elementLabel,
      });

      if (elementTag === 'button' || interactiveElement.getAttribute('role') === 'button') {
        trackSectionEvent('button_click', parentSection.id, {
          element_tag: elementTag,
          element_label: elementLabel,
        });
      }
    };

    document.addEventListener('click', handleSectionClick);

    return () => {
      sectionObserver.disconnect();
      document.removeEventListener('click', handleSectionClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#e8e8e8]">
      <MetaTags />
      <ScrollProgress />
      <NavigationDock />
      <SystemHeader />
      {/* <AtAGlance /> */}
      <Capabilities />
      <ExecutionLog />
      <AuxiliaryModules />
      <RunningServices />
      
      <Contact />
      <SystemFooter />
    </div>
  );
}