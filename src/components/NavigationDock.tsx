import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Menu, X, Pause, Play, Compass, ArrowUpRight } from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'AI Systems', href: '#services', id: 'services' },
  { label: 'Capabilities', href: '#capabilities', id: 'capabilities' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Academic', href: '#auxiliary-modules', id: 'auxiliary-modules' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

interface NavigationDockProps {
  activeSection: string;
  motionEnabled: boolean;
  onToggleMotion: () => void;
  onNavigateSection?: (sectionId: string) => void;
  inFlight?: boolean;
  flightProgress?: number;
}

export function NavigationDock({
  activeSection,
  motionEnabled,
  onToggleMotion,
  onNavigateSection,
  inFlight = false,
  flightProgress = 0,
}: NavigationDockProps) {
  const [scrollScrolled, setScrollScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollScrolled(window.scrollY > 110);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isScrolled = inFlight ? flightProgress > 0.35 : scrollScrolled;

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
      setMobileMenuOpen(false);
    } else {
      setMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    setMobileMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection('hero');
      return;
    }
    window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'auto' });
  };

  return (
    <header
      className="fixed left-0 right-0 top-0 z-40 transition-all duration-300"
      style={{
        backgroundColor: isScrolled ? 'rgba(6, 7, 11, 0.84)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        borderBottom: isScrolled
          ? '1px solid rgba(232, 238, 250, 0.09)'
          : '1px solid transparent',
        paddingTop: isScrolled ? '0.75rem' : '1.15rem',
        paddingBottom: isScrolled ? '0.75rem' : '1.15rem',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-12 lg:px-16">
        {/* Identity Mark */}
        <a
          href="#hero"
          onClick={(e) => handleAnchorClick(e, 'hero')}
          className="group flex items-center gap-3 text-[#f2f5fa] transition-colors hover:text-[#ff7e36]"
          aria-label="Shlok Ramteke — Back to top"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors"
            style={{
              borderColor: 'rgba(232, 238, 250, 0.14)',
              backgroundColor: 'rgba(12, 16, 25, 0.85)',
            }}
          >
            <Compass className="h-4 w-4 text-[#ff7e36] transition-transform duration-500 group-hover:rotate-45" />
          </span>
          <span className="font-mono-tech text-xs font-medium tracking-wider text-[#f2f5fa]">
            SHLOK.RAMTEKE
          </span>
        </a>

        {/* Desktop Spatial Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 rounded-md border px-1.5 py-1"
          style={{
            borderColor: 'rgba(232, 238, 250, 0.1)',
            backgroundColor: 'rgba(12, 16, 25, 0.72)',
            backdropFilter: 'blur(12px)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.id)}
                className="relative rounded px-3 py-1.5 font-mono-tech text-xs transition-colors"
                style={{
                  color: isActive ? '#fff4ec' : '#9aa4b8',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeSpatialNav"
                    className="absolute inset-0 rounded border"
                    style={{
                      borderColor: 'rgba(255, 126, 54, 0.55)',
                      backgroundColor: 'rgba(255, 126, 54, 0.14)',
                    }}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Motion Toggle + Top + Connect */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleMotion}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-md border px-3 py-2 font-mono-tech text-xs transition-colors hover:border-[#62b6ff]/60 hover:text-[#62b6ff] sm:min-h-[36px] sm:min-w-0 sm:px-2.5 sm:py-1.5"
            style={{
              borderColor: motionEnabled
                ? 'rgba(98, 182, 255, 0.35)'
                : 'rgba(232, 238, 250, 0.14)',
              backgroundColor: 'rgba(12, 16, 25, 0.78)',
              color: motionEnabled ? '#62b6ff' : '#9aa4b8',
            }}
            aria-label={motionEnabled ? 'Pause 3D field animation' : 'Play 3D field animation'}
          >
            {motionEnabled ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span className="hidden sm:inline">{motionEnabled ? 'Pause 3D' : 'Play 3D'}</span>
          </button>

          <AnimatePresence>
            {isScrolled && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                onClick={scrollToTop}
                className="hidden sm:inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 font-mono-tech text-xs text-[#9aa4b8] transition-colors hover:border-[#ff7e36]/55 hover:text-[#f2f5fa]"
                style={{
                  borderColor: 'rgba(232, 238, 250, 0.12)',
                  backgroundColor: 'rgba(12, 16, 25, 0.78)',
                }}
                aria-label="Scroll back to top"
              >
                <ArrowUp className="h-3 w-3 text-[#ff7e36]" />
                <span>Top</span>
              </motion.button>
            )}
          </AnimatePresence>

          <a
            href="#contact"
            onClick={(e) => handleAnchorClick(e, 'contact')}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 font-mono-tech text-xs font-medium transition-colors"
            style={{
              borderColor: 'rgba(255, 126, 54, 0.58)',
              backgroundColor: 'rgba(255, 126, 54, 0.14)',
              color: '#fff4ec',
            }}
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#ff7e36]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-md border text-[#b4bfd4] hover:text-[#f2f5fa] md:hidden"
            style={{
              borderColor: 'rgba(232, 238, 250, 0.14)',
              backgroundColor: 'rgba(12, 16, 25, 0.85)',
            }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b px-6 py-4 md:hidden"
            style={{
              borderColor: 'rgba(232, 238, 250, 0.1)',
              backgroundColor: 'rgba(6, 7, 11, 0.96)',
              backdropFilter: 'blur(18px)',
            }}
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.id)}
                    className="flex min-h-[44px] items-center justify-between rounded-md border px-3.5 py-2.5 font-mono-tech text-xs transition-colors"
                    style={{
                      borderColor: isActive
                        ? 'rgba(255, 126, 54, 0.55)'
                        : 'rgba(232, 238, 250, 0.09)',
                      backgroundColor: isActive
                        ? 'rgba(255, 126, 54, 0.12)'
                        : 'rgba(12, 16, 25, 0.7)',
                      color: isActive ? '#fff4ec' : '#b4bfd4',
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="text-[#7f8ca6]">#{item.id}</span>
                  </a>
                );
              })}
              {isScrolled && (
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border px-3.5 py-2.5 font-mono-tech text-xs text-[#f2f5fa] transition-colors hover:border-[#ff7e36]/55"
                  style={{
                    borderColor: 'rgba(232, 238, 250, 0.14)',
                    backgroundColor: 'rgba(12, 16, 25, 0.78)',
                  }}
                >
                  <ArrowUp className="h-3.5 w-3.5 text-[#ff7e36]" />
                  <span>Back to Top</span>
                </button>
              )}
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, 'contact')}
                className="btn-spatial-primary mt-2 w-full"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
