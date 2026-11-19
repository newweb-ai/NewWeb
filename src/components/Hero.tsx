import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowDown,
  Sparkles,
  Layers,
  Globe,
  Compass
} from 'lucide-react';
import { HeroVisual } from './HeroVisual';

interface HeroProps {
  onOpenDemoModal: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenDemoModal, onExploreServices }) => {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-transparent"
    >
      {/* Background Soft Glow Orbs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-[#F3EEFF] dark:bg-[#6257FF]/12 rounded-full blur-3xl opacity-70 dark:opacity-50 pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-20 right-1/4 w-[420px] h-[420px] bg-[#EAF2FF] dark:bg-[#38BDF8]/10 rounded-full blur-3xl opacity-70 dark:opacity-50 pointer-events-none -z-10 animate-pulse-glow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 right-10 w-72 h-72 bg-[#A855F7]/10 dark:bg-[#A855F7]/12 rounded-full blur-3xl opacity-50 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-5 flex flex-col justify-center text-left z-10">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-sm font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                From First Idea to Final Launch.
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-black tracking-tight text-slate-900 dark:text-white leading-[1.08] mb-4 text-balance">
              YOU THINK,<br />
              <span className="gradient-text-electric">WE CREATE!</span>
            </h1>

            {/* Service Line */}
            <p className="text-base sm:text-lg font-bold text-[#6257FF] dark:text-[#818CF8] tracking-tight mb-3">
              Websites. Online Stores. AI Solutions.
            </p>

            {/* Description */}
            <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              We turn ambitious ideas into beautifully designed websites, powerful online stores, and intelligent digital experiences.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10">
              <button
                onClick={onOpenDemoModal}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] active:scale-[0.98] shadow-lg shadow-[#6257FF]/30 hover:shadow-xl hover:shadow-[#6257FF]/40 transition-all duration-200 cursor-pointer"
              >
                <span>Book Your Free Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreServices}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900/90 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98] border border-slate-200/80 dark:border-slate-700/80 shadow-sm hover:border-slate-300 dark:hover:border-slate-600 transition-all duration-200 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#6257FF] dark:text-[#818CF8]" />
                <span>Explore Our Services</span>
              </button>
            </div>

            {/* Trust Markers / Badges */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-6 sm:gap-8 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#EAF2FF] dark:bg-slate-800 text-[#6257FF] dark:text-[#818CF8] flex items-center justify-center shadow-xs">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <span>Modern Design</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#F3EEFF] dark:bg-slate-800 text-[#A855F7] dark:text-[#C084FC] flex items-center justify-center shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span>AI-Powered</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-sky-400 flex items-center justify-center shadow-xs">
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <span>Global Clients</span>
              </div>
            </div>
          </div>

          {/* Right Column: Realistic 3D Laptop with 4 Orbiting Glass Cards */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <HeroVisual
              onOpenDemoModal={onOpenDemoModal}
              onExploreServices={onExploreServices}
            />
          </div>

        </div>

        {/* Subtle Scroll Indicator (Fades out on scroll) */}
        <div
          className={`pt-10 sm:pt-14 flex justify-center transition-all duration-500 ease-out ${
            hasScrolled
              ? 'opacity-0 translate-y-2 pointer-events-none'
              : 'opacity-100 translate-y-0'
          }`}
          aria-hidden={hasScrolled}
        >
          <button
            type="button"
            onClick={onExploreServices}
            tabIndex={hasScrolled ? -1 : 0}
            aria-label="Scroll to explore services"
            className="group inline-flex flex-col items-center gap-2 py-2 px-4 text-slate-400 dark:text-slate-500 hover:text-[#6257FF] dark:hover:text-[#818CF8] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] rounded-xl"
          >
            <span className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 group-hover:text-[#6257FF] dark:group-hover:text-[#818CF8] transition-colors">
              Scroll
            </span>
            <ArrowDown className="w-4 h-4 animate-scroll-arrow" />
          </button>
        </div>
      </div>
    </section>
  );
};
