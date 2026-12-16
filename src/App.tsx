/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Hero } from './components/Hero';
import { AnimatedGradientBackground } from './components/AnimatedGradientBackground';
import { ServicesSection } from './components/ServicesSection';
import { HowWeWork } from './components/HowWeWork';
import { OwnershipSection } from './components/OwnershipSection';
import { TeamSection } from './components/TeamSection';
// import { PortfolioSection } from './components/PortfolioSection';
import { WhyNewWeb } from './components/WhyNewWeb';
import { CtaBanner } from './components/CtaBanner';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { DemoModal } from './components/DemoModal';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { CookieBanner } from './components/CookieBanner';
import { LegalPages } from './components/LegalPages';
import { LegalPageSlug } from './data/legalContent';
import { enforceConsentState, getStoredConsent } from './utils/consent';

const LEGAL_SLUGS: LegalPageSlug[] = [
  'privacy-policy',
  'terms-and-conditions',
  'cookie-policy',
  'refund-policy',
];

function parseLegalSlugFromUrl(): LegalPageSlug | null {
  if (typeof window === 'undefined') return null;
  const hashClean = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if ((LEGAL_SLUGS as string[]).includes(hashClean)) {
    return hashClean as LegalPageSlug;
  }
  const pathClean = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if ((LEGAL_SLUGS as string[]).includes(pathClean)) {
    return pathClean as LegalPageSlug;
  }
  return null;
}

export default function App() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState(false);
  const [isCookiePrefsOpen, setIsCookiePrefsOpen] = useState(false);
  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageSlug | null>(() =>
    parseLegalSlugFromUrl()
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  // Enforce cookie & non-essential tracking consent state immediately on load
  useEffect(() => {
    enforceConsentState(getStoredConsent());
  }, []);

  // Sync browser hash/history changes for legal pages
  useEffect(() => {
    const handleHashOrPop = () => {
      const nextLegal = parseLegalSlugFromUrl();
      setActiveLegalPage(nextLegal);
      if (nextLegal) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashOrPop);
    window.addEventListener('popstate', handleHashOrPop);
    return () => {
      window.removeEventListener('hashchange', handleHashOrPop);
      window.removeEventListener('popstate', handleHashOrPop);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('newweb-theme', theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenDemo = () => {
    setIsDemoModalOpen(true);
  };

  const handleCloseDemo = () => {
    setIsDemoModalOpen(false);
  };

  const handleNavigateLegal = (slug: LegalPageSlug) => {
    setActiveLegalPage(slug);
    window.location.hash = `#/${slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackHome = () => {
    setActiveLegalPage(null);
    if (window.location.hash.startsWith('#/')) {
      history.replaceState(null, '', window.location.pathname || '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHomeSection = (sectionId: string) => {
    if (activeLegalPage) {
      setActiveLegalPage(null);
      history.replaceState(null, '', `#${sectionId}`);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreServices = () => {
    handleNavigateHomeSection('services');
  };

  return (
    <div className="min-h-screen bg-[#FCFDFF] dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-[#6257FF]/15 selection:text-[#6257FF] dark:selection:bg-[#818CF8]/25 dark:selection:text-[#C7D2FE] relative overflow-x-hidden transition-colors duration-300">
      {/* WCAG 2.2 AA Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-[#6257FF] focus:text-white focus:text-xs focus:font-bold focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Top Viewport Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Continuous Soft Animated CSS Gradient Background */}
      <AnimatedGradientBackground />

      {/* 2. Sticky Navigation */}
      <Navbar
        onOpenDemoModal={handleOpenDemo}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigateHomeSection={handleNavigateHomeSection}
      />

      {/* 3. Main Content Sections or Dedicated Legal Pages */}
      <main id="main-content" tabIndex={-1} className="relative z-10 focus:outline-none">
        {activeLegalPage ? (
          <LegalPages
            page={activeLegalPage}
            onBackHome={handleBackHome}
            onNavigateLegal={handleNavigateLegal}
            onOpenCookieSettings={() => setIsCookiePrefsOpen(true)}
          />
        ) : (
          <>
            {/* Hero Section */}
            <Hero
              onOpenDemoModal={handleOpenDemo}
              onExploreServices={handleExploreServices}
            />

            {/* Service Offerings */}
            <ServicesSection onOpenDemoModal={handleOpenDemo} />

            {/* Four-Step Process */}
            <HowWeWork />

            {/* Dedicated Client Website Ownership & Freedom USP */}
            <OwnershipSection />

            {/* Team: Simran Bhargava, Ankit Singh, Ashu Sharma */}
            <TeamSection />

            {/* Portfolio: Pan Media Solutions (Client), E-commerce Concept, AI Prototype */}
            {/* <PortfolioSection onOpenDemoModal={handleOpenDemo} /> */}

            {/* Why New Web */}
            <WhyNewWeb />

            {/* Book Your Free Demo CTA Banner */}
            <CtaBanner
              onOpenDemoModal={handleOpenDemo}
              onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
            />

            {/* FAQ Accordion */}
            <FaqSection />
          </>
        )}
      </main>

      {/* 4. Footer with Legal Pages, Cookie Settings & Business Transparency */}
      <Footer
        onOpenDemoModal={handleOpenDemo}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
        onNavigateLegal={handleNavigateLegal}
        onOpenCookieSettings={() => setIsCookiePrefsOpen(true)}
        onNavigateHomeSection={handleNavigateHomeSection}
      />

      {/* 5. Multi-Step Demo Inquiry Flow Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={handleCloseDemo}
        onNavigateLegal={handleNavigateLegal}
      />

      {/* 6. Persistent Floating Assistant Widget */}
      <AiAssistantWidget
        isOpen={isAiAssistantOpen}
        onToggle={() => setIsAiAssistantOpen(!isAiAssistantOpen)}
        onOpenDemoModal={handleOpenDemo}
      />

      {/* 7. Persistent Floating WhatsApp Widget */}
      <WhatsAppWidget />

      {/* 8. Cookie Consent Banner & Granular Preferences Modal */}
      <CookieBanner
        isPreferencesOpen={isCookiePrefsOpen}
        onOpenPreferences={() => setIsCookiePrefsOpen(true)}
        onClosePreferences={() => setIsCookiePrefsOpen(false)}
        onNavigateLegal={handleNavigateLegal}
      />
    </div>
  );
}
