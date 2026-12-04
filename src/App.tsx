import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { LegalModal } from './components/modals/LegalModal';
import { SupportModal } from './components/modals/SupportModal';
import { CtaSection } from './components/sections/CtaSection';
import { DeviceSection } from './components/sections/DeviceSection';
import { FaqSection } from './components/sections/FaqSection';
import { FeaturesSection } from './components/sections/FeaturesSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { WhySafenSection } from './components/sections/WhySafenSection';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import type { LegalDocKey } from './data/legalData';
import type { InquiryTopic } from './hooks/useSupportForm';

export function App() {
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);
  const [supportModalState, setSupportModalState] = useState<{
    open: boolean;
    topic: InquiryTopic;
  }>({ open: false, topic: 'support' });

  const openInquiry = useCallback((topic: InquiryTopic) => {
    setSupportModalState({ open: true, topic });
  }, []);

  const openSupport = useCallback(() => {
    openInquiry('support');
  }, [openInquiry]);

  const closeInquiry = useCallback(() => {
    setSupportModalState((prev) => ({ ...prev, open: false }));
  }, []);

  const closeLegalDoc = useCallback(() => {
    setActiveLegalDoc(null);
  }, []);

  // Support shareable hash deep-links like #privacy, #terms, #disclaimer, #support-form
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'privacy' || hash === 'terms' || hash === 'disclaimer') {
        setActiveLegalDoc(hash);
      } else if (hash === 'support-form') {
        setSupportModalState({ open: true, topic: 'support' });
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-white text-safen-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-safen-forestDeep focus:shadow-lg"
        >
          Skip to main content
        </a>

        <Navbar onOpenSupport={openSupport} />

        <main id="main-content" className="flex-1">
          <HeroSection />
          <HowItWorksSection />
          <FeaturesSection />
          <DeviceSection />
          <WhySafenSection />
          <FaqSection />
          <CtaSection onOpenInquiry={openInquiry} />
        </main>

        <Footer onOpenLegal={setActiveLegalDoc} onOpenInquiry={openInquiry} />

        <SupportModal
          isOpen={supportModalState.open}
          initialTopic={supportModalState.topic}
          onClose={closeInquiry}
        />

        <LegalModal
          activeDoc={activeLegalDoc}
          onSelectDoc={setActiveLegalDoc}
          onClose={closeLegalDoc}
        />
      </div>
    </ErrorBoundary>
  );
}

export default App;
