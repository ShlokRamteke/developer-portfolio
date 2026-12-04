import React, { Suspense, lazy, useEffect, useState, useCallback, useRef } from 'react';
import { SystemHeader } from './components/SystemHeader';
import { Capabilities } from './components/Capabilities';
import { ExecutionLog } from './components/ExecutionLog';
import { RunningServices } from './components/RunningServices';
import { AuxiliaryModules } from './components/AuxiliaryModules';
import { Contact } from './components/Contact';
import { SystemFooter } from './components/SystemFooter';
import { ScrollProgress } from './components/ScrollProgress';
import { NavigationDock } from './components/NavigationDock';
import { FlightMinimap } from './components/FlightMinimap';
import { MetaTags } from './components/MetaTags';
import { FLIGHT_STATIONS } from './data/flightStations';
import { startVisitorTracking } from './utils/visitorTracking';

const TerrainCanvas = lazy(() =>
  import('./components/TerrainCanvas').then((m) => ({ default: m.TerrainCanvas }))
);

const TOTAL_RUNWAY_UNITS = 8; // 0..4 (100vh each), 4..7 (Services 5-project dwell), 7..8 (to Contact)
const PROJECT_COUNT = 5;

function getInitialStationIndex(): number {
  if (typeof window === 'undefined') return 0;
  const param = new URLSearchParams(window.location.search).get('station');
  const hash = window.location.hash.replace('#', '');
  const target = param || hash;
  if (!target) return 0;
  const idx = FLIGHT_STATIONS.findIndex((s) => s.id === target);
  return idx >= 0 ? idx : 0;
}

function stationIndexToRunwayUnit(idx: number): number {
  if (idx <= 4) return idx;
  return TOTAL_RUNWAY_UNITS;
}

function mapRunwayUnitToFlight(u: number): {
  flightProgress: number;
  projectIndex: number;
  serviceSubProgress: number;
} {
  if (u <= 4) {
    return { flightProgress: u, projectIndex: 0, serviceSubProgress: 0 };
  }
  if (u < 7) {
    const sub = (u - 4) / 3; // 0..1 across the 5 projects
    const projectIndex = Math.min(PROJECT_COUNT - 1, Math.floor(sub * PROJECT_COUNT));
    return { flightProgress: 4, projectIndex, serviceSubProgress: sub };
  }
  return {
    flightProgress: 4 + (u - 7),
    projectIndex: PROJECT_COUNT - 1,
    serviceSubProgress: 1,
  };
}

export default function App() {
  const initialIdx = getInitialStationIndex();
  const [activeSection, setActiveSection] = useState<string>(FLIGHT_STATIONS[initialIdx].id);
  const [flightProgress, setFlightProgress] = useState<number>(initialIdx);
  const [activeProjectIndex, setActiveProjectIndex] = useState<number>(0);
  const [serviceSubProgress, setServiceSubProgress] = useState<number>(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [motionEnabled, setMotionEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [autoFly, setAutoFly] = useState<boolean>(false);
  const [hoverPulse, setHoverPulse] = useState<number>(0);
  const [shockTrigger, setShockTrigger] = useState<number>(0);

  const isFlightMode = isDesktop && motionEnabled;
  const maxStationIdx = FLIGHT_STATIONS.length - 1;
  const viewedSectionsRef = useRef<Set<string>>(new Set());
  const prevProjectRef = useRef<number>(0);
  const pendingFocusStationRef = useRef<string | null>(null);

  useEffect(() => startVisitorTracking(), []);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Flight Mode: sync window scrollY -> flightProgress (0..5) + 5-project scroll cycle
  useEffect(() => {
    if (!isFlightMode) return;

    const updateFlight = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const u = Math.min(
        TOTAL_RUNWAY_UNITS,
        Math.max(0, (window.scrollY / maxScroll) * TOTAL_RUNWAY_UNITS)
      );
      const mapped = mapRunwayUnitToFlight(u);
      setFlightProgress(mapped.flightProgress);
      setActiveProjectIndex(mapped.projectIndex);
      setServiceSubProgress(mapped.serviceSubProgress);
      if (mapped.projectIndex !== prevProjectRef.current) {
        prevProjectRef.current = mapped.projectIndex;
        setHoverPulse((n) => n + 1);
      }
      const nearest = FLIGHT_STATIONS[Math.round(mapped.flightProgress)] || FLIGHT_STATIONS[0];
      setActiveSection(nearest.id);
    };

    if (initialIdx > 0) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const targetU = stationIndexToRunwayUnit(initialIdx);
      window.scrollTo({
        top: (targetU / TOTAL_RUNWAY_UNITS) * maxScroll,
        behavior: 'instant',
      });
    } else {
      updateFlight();
    }

    window.addEventListener('scroll', updateFlight, { passive: true });
    return () => window.removeEventListener('scroll', updateFlight);
  }, [isFlightMode, initialIdx]);

  // Auto-Fly Tour: smoothly glides down the virtual runway, cancels on manual wheel/touch
  useEffect(() => {
    if (!autoFly || !isFlightMode) return;

    const stopAuto = () => setAutoFly(false);
    window.addEventListener('wheel', stopAuto, { passive: true });
    window.addEventListener('touchstart', stopAuto, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    if (window.scrollY >= maxScroll - 4) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const nextY = window.scrollY + dt * (maxScroll / 28);
      if (nextY >= maxScroll) {
        window.scrollTo({ top: maxScroll, behavior: 'instant' });
        setAutoFly(false);
        return;
      }
      window.scrollTo({ top: nextY, behavior: 'instant' });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', stopAuto);
      window.removeEventListener('touchstart', stopAuto);
    };
  }, [autoFly, isFlightMode]);

  // Vertical Mode fallback: IntersectionObserver tracks active section
  useEffect(() => {
    if (isFlightMode) return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>('section[id]'));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
            const idx = FLIGHT_STATIONS.findIndex((s) => s.id === entry.target.id);
            if (idx !== -1) setFlightProgress(idx);
          }
        });
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isFlightMode]);

  const warpToStation = useCallback(
    (stationIndex: number, instant = false) => {
      setAutoFly(false);
      const clamped = Math.max(0, Math.min(maxStationIdx, stationIndex));
      const targetId = FLIGHT_STATIONS[clamped].id;
      setShockTrigger((n) => n + 1);
      if (!isFlightMode) {
        const target = document.getElementById(targetId);
        target?.scrollIntoView({ behavior: !instant && motionEnabled ? 'smooth' : 'auto' });
        requestAnimationFrame(() => target?.focus({ preventScroll: true }));
        return;
      }
      pendingFocusStationRef.current = targetId;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const targetU = stationIndexToRunwayUnit(clamped);
      const targetY = (targetU / TOTAL_RUNWAY_UNITS) * maxScroll;
      window.scrollTo({ top: targetY, behavior: instant ? 'instant' : 'smooth' });
      if (instant) {
        setFlightProgress(clamped);
        setActiveSection(targetId);
      }
    },
    [isFlightMode, maxStationIdx, motionEnabled]
  );

  // Move focus cleanly once the target flight panel leaves inert state
  useEffect(() => {
    if (!isFlightMode || !pendingFocusStationRef.current) return;
    const targetId = pendingFocusStationRef.current;
    const idx = FLIGHT_STATIONS.findIndex((s) => s.id === targetId);
    if (idx !== -1 && Math.abs(idx - flightProgress) < 0.42) {
      pendingFocusStationRef.current = null;
      requestAnimationFrame(() => {
        document.getElementById(targetId)?.focus({ preventScroll: true });
      });
    }
  }, [isFlightMode, flightProgress]);

  const handleSelectProjectIndex = useCallback(
    (projectIdx: number) => {
      setAutoFly(false);
      setActiveProjectIndex(projectIdx);
      if (!isFlightMode) return;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const u = 4 + ((projectIdx + 0.15) / PROJECT_COUNT) * 3;
      window.scrollTo({ top: (u / TOTAL_RUNWAY_UNITS) * maxScroll, behavior: 'smooth' });
    },
    [isFlightMode]
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      const idx = FLIGHT_STATIONS.findIndex((s) => s.id === sectionId);
      if (idx !== -1) {
        warpToStation(idx);
      }
    },
    [warpToStation]
  );

  useEffect(() => {
    if (!isFlightMode) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const curIdx = Math.round(flightProgress);
      if (e.key === 'PageDown' || (e.key === 'ArrowDown' && e.shiftKey)) {
        e.preventDefault();
        warpToStation(curIdx + 1);
      } else if (e.key === 'PageUp' || (e.key === 'ArrowUp' && e.shiftKey)) {
        e.preventDefault();
        warpToStation(curIdx - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFlightMode, flightProgress, warpToStation]);

  useEffect(() => {
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    if (w.gtag && activeSection && !viewedSectionsRef.current.has(activeSection)) {
      viewedSectionsRef.current.add(activeSection);
      w.gtag('event', 'section_view', {
        section_id: activeSection,
        section_name: activeSection.replace(/-/g, ' '),
      });
    }
  }, [activeSection]);

  useEffect(() => {
    const w = window as Window & { gtag?: (...args: unknown[]) => void };
    const handleSectionClick = (event: MouseEvent) => {
      if (!w.gtag) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const interactiveElement = target.closest('a,button,input,textarea,select,[role="button"]');
      if (!interactiveElement) return;

      const parentSection = interactiveElement.closest<HTMLElement>('section[id], section[data-section]');
      const sectionId = parentSection?.id || parentSection?.dataset.section;
      if (!sectionId) return;

      const elementTag = interactiveElement.tagName.toLowerCase();
      const elementLabel =
        interactiveElement.getAttribute('aria-label') ||
        interactiveElement.textContent?.trim().slice(0, 80) ||
        'unlabeled';

      w.gtag('event', 'section_click', {
        section_id: sectionId,
        section_name: sectionId.replace(/-/g, ' '),
        element_tag: elementTag,
        element_label: elementLabel,
      });

      if (elementTag === 'button' || interactiveElement.getAttribute('role') === 'button') {
        w.gtag('event', 'button_click', {
          section_id: sectionId,
          section_name: sectionId.replace(/-/g, ' '),
          element_tag: elementTag,
          element_label: elementLabel,
        });
      }
    };

    document.addEventListener('click', handleSectionClick);
    return () => document.removeEventListener('click', handleSectionClick);
  }, []);

  const handleCardPulse = useCallback(() => {
    setHoverPulse((n) => n + 1);
  }, []);

  const activeStationIndex = Math.round(flightProgress);

  const stationContents = [
    <SystemHeader
      key="hero"
      motionEnabled={motionEnabled}
      inFlight={isFlightMode}
      autoFly={autoFly}
      onToggleAutoFly={() => setAutoFly((prev) => !prev)}
      onNavigateSection={handleNavigateSection}
    />,
    <Capabilities
      key="capabilities"
      inFlight={isFlightMode}
      onNodePulse={handleCardPulse}
      onNavigateSection={handleNavigateSection}
    />,
    <ExecutionLog key="experience" motionEnabled={motionEnabled} inFlight={isFlightMode} />,
    <AuxiliaryModules key="auxiliary-modules" inFlight={isFlightMode} />,
    <RunningServices
      key="services"
      motionEnabled={motionEnabled}
      flightDeckMode={isFlightMode}
      activeProjectIndex={activeProjectIndex}
      onSelectProjectIndex={handleSelectProjectIndex}
      onCardPulse={handleCardPulse}
      onNavigateSection={handleNavigateSection}
    />,
    <Contact key="contact" inFlight={isFlightMode} />,
  ];

  return (
    <div className="terrain-fallback-bg relative min-h-screen text-[#f2f5fa]">
      <MetaTags />
      <Suspense fallback={null}>
        <TerrainCanvas
          activeSection={activeSection}
          flightProgress={flightProgress}
          serviceSubProgress={serviceSubProgress}
          isFlightMode={isFlightMode}
          preset="manifold"
          motionEnabled={motionEnabled}
          hoverPulse={hoverPulse}
          shockTrigger={shockTrigger}
        />
      </Suspense>

      <ScrollProgress />
      <NavigationDock
        activeSection={activeSection}
        motionEnabled={motionEnabled}
        inFlight={isFlightMode}
        flightProgress={flightProgress}
        onToggleMotion={() => {
          setAutoFly(false);
          setMotionEnabled((prev) => !prev);
        }}
        onNavigateSection={handleNavigateSection}
      />

      {isFlightMode ? (
        <>
          {/* Virtual scroll runway: 400vh for stations 0..3, 400vh for 5-project scroll dwell, 100vh for Contact */}
          <div aria-hidden="true">
            <div data-runway-id="hero" className="h-screen w-full" />
            <div data-runway-id="capabilities" className="h-screen w-full" />
            <div data-runway-id="experience" className="h-screen w-full" />
            <div data-runway-id="auxiliary-modules" className="h-screen w-full" />
            <div data-runway-id="services" style={{ height: '400vh' }} className="w-full" />
            <div data-runway-id="contact" className="h-screen w-full" />
          </div>

          <main
            className="fixed inset-0 z-10 overflow-hidden"
            style={{ perspective: '1400px' }}
          >
            {stationContents.map((content, idx) => {
              const delta = idx - flightProgress;
              const absDelta = Math.abs(delta);
              const isVisible = absDelta < 0.72;
              const isInteractive = absDelta < 0.42;
              const opacity = Math.max(0, 1 - absDelta * 1.48);
              const scale = delta >= 0 ? 1 - delta * 0.22 : 1 - delta * 0.18;
              const translateY = delta * 34;

              return (
                <div
                  key={FLIGHT_STATIONS[idx].id}
                  inert={!isInteractive ? true : undefined}
                  aria-hidden={!isInteractive}
                  className="flight-station-panel"
                  style={{
                    opacity,
                    visibility: isVisible ? 'visible' : 'hidden',
                    pointerEvents: isInteractive ? 'auto' : 'none',
                    willChange: absDelta > 0.01 && isVisible ? 'transform, opacity' : 'auto',
                    transform: `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`,
                  }}
                >
                  <div className="flight-station-inner">{content}</div>
                </div>
              );
            })}
          </main>

          <FlightMinimap
            flightProgress={flightProgress}
            activeIndex={activeStationIndex}
            autoFly={autoFly}
            onToggleAutoFly={() => setAutoFly((prev) => !prev)}
            onWarpTo={warpToStation}
          />
        </>
      ) : (
        <>
          <main className="relative z-10">
            <SystemHeader
              motionEnabled={motionEnabled}
              onNavigateSection={handleNavigateSection}
            />
            <Capabilities
              onNodePulse={handleCardPulse}
              onNavigateSection={handleNavigateSection}
            />
            <ExecutionLog motionEnabled={motionEnabled} />
            <AuxiliaryModules />
            <RunningServices
              motionEnabled={motionEnabled}
              flightDeckMode={false}
              onCardPulse={handleCardPulse}
              onNavigateSection={handleNavigateSection}
            />
            <Contact />
          </main>
          <SystemFooter />
        </>
      )}
    </div>
  );
}
