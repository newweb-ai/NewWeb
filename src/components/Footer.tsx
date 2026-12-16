import React from 'react';
import { ArrowRight, Instagram, Linkedin, Cookie } from 'lucide-react';
import { BUSINESS_CONTACT, LegalPageSlug } from '../data/legalContent';

interface FooterProps {
  onOpenDemoModal: () => void;
  onOpenAiAssistant: () => void;
  onNavigateLegal: (slug: LegalPageSlug) => void;
  onOpenCookieSettings: () => void;
  onNavigateHomeSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDemoModal,
  onOpenAiAssistant,
  onNavigateLegal,
  onOpenCookieSettings,
  onNavigateHomeSection,
}) => {
  const quickLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'How We Work', href: '#process', id: 'process' },
    { name: 'Ownership Promise', href: '#ownership', id: 'ownership' },
    { name: 'Our Team', href: '#team', id: 'team' },
    // { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
  ];

  const servicesList = [
    { name: 'Website Development', id: 'service-website-design' },
    { name: 'E-commerce Solutions', id: 'service-ecommerce' },
    { name: 'AI Chatbots', id: 'service-ai-chatbots' },
    { name: 'AI SEO & Growth', id: 'service-ai-seo' },
  ];

  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    onNavigateHomeSection(sectionId);
  };

  return (
    <footer className="bg-slate-50 dark:bg-slate-950/90 border-t border-slate-200/80 dark:border-slate-800/80 pt-16 pb-12 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-200 dark:border-slate-800">
          {/* Brand Info & Business Transparency */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              onClick={(e) => handleSectionLink(e, 'home')}
              className="inline-flex items-center mb-4 group cursor-pointer"
            >
              <img
                src="/assets/logo/newweb-logo-light.svg"
                alt="NewWeb home"
                className="block dark:hidden h-10 sm:h-11 md:h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
              <img
                src="/assets/logo/newweb-logo-dark.svg"
                alt="NewWeb home"
                className="hidden dark:block h-10 sm:h-11 md:h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
              />
            </a>

            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
              From First Idea to Final Launch.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm mb-5">
              We turn ambitious ideas into beautifully designed websites, powerful online stores, and intelligent digital experiences.
            </p>

            <div className="mb-5 text-xs text-slate-600 dark:text-slate-400 space-y-1 max-w-sm">
              <p>
                <strong className="text-slate-800 dark:text-slate-200">Support &amp; Privacy:</strong>{' '}
                <a
                  href={`mailto:${BUSINESS_CONTACT.supportEmail}`}
                  className="underline hover:text-[#6257FF] dark:hover:text-[#A5B4FC]"
                >
                  {BUSINESS_CONTACT.supportEmail}
                </a>
              </p>
              <p>{BUSINESS_CONTACT.legalEntityNotice}</p>
              <p>{BUSINESS_CONTACT.registeredAddressNotice}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] transition-all shadow-sm cursor-pointer"
              >
                <span>Book Free Demo</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSectionLink(e, link.id)}
                    className="text-slate-600 dark:text-slate-300 hover:text-[#6257FF] dark:hover:text-[#A5B4FC] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Services
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {servicesList.map((service) => (
                <li key={service.name}>
                  <a
                    href={`#${service.id}`}
                    onClick={(e) => handleSectionLink(e, service.id)}
                    className="text-slate-600 dark:text-slate-300 hover:text-[#6257FF] dark:hover:text-[#A5B4FC] transition-colors"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Follow Us */}
          <div>
            <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              Connect
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm mb-6">
              <li>
                <button
                  type="button"
                  onClick={onOpenDemoModal}
                  className="text-slate-600 dark:text-slate-300 hover:text-[#6257FF] dark:hover:text-[#A5B4FC] transition-colors text-left cursor-pointer"
                >
                  Book a Demo
                </button>
              </li>
              <li className="hidden">
                <button
                  type="button"
                  onClick={onOpenAiAssistant}
                  className="text-slate-600 dark:text-slate-300 hover:text-[#6257FF] dark:hover:text-[#A5B4FC] transition-colors text-left cursor-pointer"
                >
                  Ask AI Assistant
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS_CONTACT.supportEmail}`}
                  className="text-slate-600 dark:text-slate-300 hover:text-[#6257FF] dark:hover:text-[#A5B4FC] transition-colors"
                >
                  {BUSINESS_CONTACT.supportEmail}
                </a>
              </li>
            </ul>

            <div className="hidden">
              <h2 className="font-display text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
                Follow Us
              </h2>
              <div className="flex items-center gap-3">
                {/* Instagram marked Coming soon */}
                <div className="relative group inline-flex items-center">
                  <button
                    type="button"
                    aria-disabled="true"
                    aria-label="Instagram (Coming soon)"
                    title="Instagram (Coming soon)"
                    onClick={(e) => e.preventDefault()}
                    className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-pink-600 dark:text-pink-400 flex items-center justify-center opacity-80 cursor-not-allowed shadow-2xs"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span
                    aria-hidden="true"
                    className="absolute -top-7 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-slate-800 text-white text-[10px] font-semibold px-2 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none"
                  >
                    Coming soon
                  </span>
                </div>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-[#6257FF] dark:text-[#A5B4FC] hover:bg-[#6257FF] dark:hover:bg-[#6257FF] hover:text-white dark:hover:text-white flex items-center justify-center transition-all duration-200 shadow-2xs cursor-pointer"
                  aria-label="New Web LinkedIn (opens in new tab)"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal Pages & Cookie Settings */}
        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-300">
          <div>
            © 2026 New Web. All rights reserved.
          </div>

          <nav
            aria-label="Legal and privacy links"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
          >
            <a
              href="#/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateLegal('privacy-policy');
              }}
              className="hover:text-slate-950 dark:hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#/terms-and-conditions"
              onClick={(e) => {
                e.preventDefault();
                onNavigateLegal('terms-and-conditions');
              }}
              className="hover:text-slate-950 dark:hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="#/cookie-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateLegal('cookie-policy');
              }}
              className="hover:text-slate-950 dark:hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Cookie Policy
            </a>
            <a
              href="#/refund-policy"
              onClick={(e) => {
                e.preventDefault();
                onNavigateLegal('refund-policy');
              }}
              className="hover:text-slate-950 dark:hover:text-white underline-offset-4 hover:underline transition-colors"
            >
              Refund &amp; Cancellation Policy
            </a>
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="inline-flex items-center gap-1.5 font-semibold text-[#6257FF] dark:text-[#A5B4FC] hover:text-[#4F46E5] dark:hover:text-white transition-colors cursor-pointer"
            >
              <Cookie className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cookie Settings</span>
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
};
