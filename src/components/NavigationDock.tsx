import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Menu, X, Terminal, Sparkles } from 'lucide-react';
import { ENV } from '../utils/env';

interface NavItem {
  label: string;
  shortLabel: string;
  href: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Capabilities', shortLabel: 'Skills', href: '#capabilities', id: 'capabilities' },
  { label: 'Experience', shortLabel: 'Log', href: '#experience', id: 'experience' },
  { label: 'Modules', shortLabel: 'Modules', href: '#auxiliary-modules', id: 'auxiliary-modules' },
  { label: 'AI Systems', shortLabel: 'Systems', href: '#services', id: 'services' },
  { label: 'Contact', shortLabel: 'Contact', href: '#contact', id: 'contact' },
];

export function NavigationDock() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-[#1a1a1a] bg-[#0a0a0a]/90 backdrop-blur-md py-3 shadow-lg shadow-black/40'
          : 'border-b border-transparent bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-12 lg:px-20">
        {/* Left: Identity / Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-2 font-mono text-sm tracking-wide text-[#e8e8e8] transition-colors hover:text-[#00e6ff]"
          aria-label="Scroll to top"
        >
          <div className="flex h-7 w-7 items-center justify-center border border-[#1f1f1f] bg-[#0d0d0d] transition-colors group-hover:border-[#00e6ff]/60">
            <Terminal className="h-3.5 w-3.5 text-[#00e6ff]" />
          </div>
          <span className="font-medium">
            SR <span className="text-[#666]">//</span> <span className="text-[#b8b8b8] group-hover:text-[#00e6ff]">AI_SYS</span>
          </span>
        </a>

        {/* Center: Desktop Navigation Pills */}
        <nav className="hidden md:flex items-center gap-1 border border-[#1a1a1a] bg-[#0d0d0d]/80 px-2 py-1 backdrop-blur-sm" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative px-3 py-1.5 font-mono text-xs transition-all duration-200 ${
                  isActive
                    ? 'text-[#00e6ff]'
                    : 'text-[#8f8f8f] hover:text-[#e8e8e8]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 border border-[#00e6ff]/40 bg-[#00e6ff]/10"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right: Quick CTA & Back to Top */}
        <div className="flex items-center gap-3">
          <AnimatePresence>
            {isScrolled && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={scrollToTop}
                className="hidden sm:flex items-center gap-1 border border-[#1f1f1f] bg-[#0d0d0d] px-2.5 py-1.5 font-mono text-xs text-[#8f8f8f] transition-all hover:border-[#00e6ff]/60 hover:text-[#00e6ff]"
                aria-label="Scroll back to top"
              >
                <ArrowUp className="h-3 w-3 text-[#00e6ff]" />
                <span>TOP</span>
              </motion.button>
            )}
          </AnimatePresence>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#00e6ff]/60 bg-[#00e6ff]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#00e6ff] transition-all hover:bg-[#00e6ff]/20 hover:shadow-[0_0_15px_rgba(0,230,255,0.2)]"
          >
            <Sparkles className="h-3 w-3" />
            <span>CONNECT</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-8 w-8 items-center justify-center border border-[#1f1f1f] bg-[#0d0d0d] text-[#8f8f8f] hover:text-[#00e6ff] md:hidden"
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
            className="border-b border-[#1a1a1a] bg-[#0d0d0d] px-6 py-4 md:hidden"
          >
            <nav className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between border px-3 py-2 font-mono text-xs transition-colors ${
                      isActive
                        ? 'border-[#00e6ff]/40 bg-[#00e6ff]/10 text-[#00e6ff]'
                        : 'border-[#1a1a1a] text-[#8f8f8f] hover:border-[#2b2b2b] hover:text-[#e8e8e8]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs text-[#666]">/{item.id}</span>
                  </a>
                );
              })}
              <div className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex w-full items-center justify-center gap-2 border border-[#00e6ff] bg-[#00e6ff]/10 py-2.5 font-mono text-xs text-[#00e6ff]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>INITIATE CONTACT</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
