import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onNavigateHomeSection?: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDemoModal,
  theme,
  onToggleTheme,
  onNavigateHomeSection
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['home', 'services', 'process', 'ownership', 'team', 'portfolio', 'faq'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'How We Work', href: '#process', id: 'process' },
    { name: 'Our Team', href: '#team', id: 'team' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'FAQ', href: '#faq', id: 'faq' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const sectionId = href.replace(/^#/, '');
    if (onNavigateHomeSection) {
      onNavigateHomeSection(sectionId);
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-md shadow-sm dark:shadow-slate-950/40 border-b border-slate-100 dark:border-slate-800/80 py-2.5 sm:py-3'
          : 'bg-white/60 dark:bg-slate-950/60 backdrop-blur-sm py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 sm:gap-8">
          {/* Brand Zone */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center group cursor-pointer shrink-0"
          >
            <img
              src="/assets/logo/newweb-logo-light.svg"
              alt="NewWeb home"
              className="block dark:hidden h-[38px] sm:h-10 md:h-11 lg:h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
            />
            <img
              src="/assets/logo/newweb-logo-dark.svg"
              alt="NewWeb home"
              className="hidden dark:block h-[38px] sm:h-10 md:h-11 lg:h-12 w-auto object-contain group-hover:opacity-90 transition-opacity"
            />
          </a>

          {/* Desktop Nav Links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1 transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#6257FF] dark:text-[#818CF8] font-semibold'
                      : 'hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6257FF] dark:bg-[#818CF8] rounded-full animate-in fade-in" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA & Theme Action */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700/90 bg-white/85 dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:border-[#6257FF]/50 dark:hover:border-indigo-400/60 hover:text-[#6257FF] dark:hover:text-amber-200 shadow-xs transition-all duration-200 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF]"
            >
              {isDark ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#6257FF] hover:bg-[#5246ea] active:scale-[0.98] shadow-md shadow-[#6257FF]/25 hover:shadow-lg hover:shadow-[#6257FF]/35 transition-all duration-200 cursor-pointer whitespace-nowrap"
            >
              <span>Book Your Free Demo</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Theme Toggle & Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-amber-300 hover:text-[#6257FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] cursor-pointer transition-colors sm:hidden"
            >
              {isDark ? <Sun className="w-5 h-5" aria-hidden="true" /> : <Moon className="w-5 h-5" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              className="p-2 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden mt-3 pt-3 pb-4 border-t border-slate-100 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl px-4 shadow-xl border border-slate-200/70 dark:border-slate-800"
          >
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#F3EEFF] dark:bg-indigo-950/70 text-[#6257FF] dark:text-[#A5B4FC] font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenDemoModal();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-[#6257FF] hover:bg-[#5246ea] shadow-md shadow-[#6257FF]/20 cursor-pointer"
                >
                  <span>Book Your Free Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
