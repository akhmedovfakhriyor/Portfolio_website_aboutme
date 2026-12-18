/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useThemeObserver } from './hooks/useThemeObserver';
import { GlobalConstellationCanvas } from './components/GlobalConstellationCanvas';
import { CollectionProvider } from './components/Collection';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { NightValley } from './components/NightValley';
import { useSectionFlow } from './hooks/useSectionFlow';
import { RustCodeExplorer } from './components/RustCodeExplorer';
import { GameSection } from './components/GameSection';
import { ArtSection } from './components/ArtSection';
import { SportsSection } from './components/SportsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { CommandPalette } from './components/CommandPalette';

export default function App() {
  useSectionFlow();
  const { activeSection, scrollToSection } = useThemeObserver();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div id="app-root" className="min-h-screen theme-canvas relative  overflow-x-clip">
      <div className="sky"><NightValley/></div>
      <GlobalConstellationCanvas activeSection={activeSection}/>
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Main Sections */}
      <CollectionProvider>
      <main className="relative z-10 overflow-x-clip">
        <HeroSection onNavigate={scrollToSection} />
        <GameSection />
        <ArtSection />
        <RustCodeExplorer />
        <SportsSection />
        <ContactSection onNavigate={scrollToSection}
          onOpenResume={() => setIsResumeOpen(true)}
        />
      </main>
      </CollectionProvider>

      {/* Footer */}
      <Footer
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Floating Go to Top Round Button (Bottom Right) */}
      <div
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <button
          id="scroll-to-top-btn"
          onClick={() => scrollToSection('hero')}
          aria-label="Scroll to top"
          title="Back to top"
          className="back-top"
        >
          <ArrowUp className="w-5 h-5 transition-transform duration-200 group-hover:-translate-y-0.5 stroke-[2.5]" />
        </button>
      </div>

      <CommandPalette
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Interactive Printable & Downloadable Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}

