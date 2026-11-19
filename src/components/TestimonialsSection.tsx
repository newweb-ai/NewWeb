import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = TESTIMONIALS.length;

  const goTo = (index: number) => {
    setActiveIndex(((index % total) + total) % total);
  };

  const handlePrev = () => goTo(activeIndex - 1);
  const handleNext = () => goTo(activeIndex + 1);

  useEffect(() => {
    if (isPaused || isHovering || total <= 1) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, isHovering, total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartX.current = null;
  };

  const getInitials = (name: string) =>
    name
      .replace(/^Dr\.\s+/i, '')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

  return (
    <section
      id="testimonials"
      className="py-24 bg-transparent relative z-10 overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#6257FF] dark:text-[#818CF8] mb-2.5">
            Client Feedback
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3 text-balance">
            What Real Clients Say About Working With Us
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
            Honest feedback from founders and teams we've partnered with from first demo to launch.
          </p>
        </div>

        {/* Glassmorphic Carousel Container */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative max-w-5xl mx-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] rounded-3xl"
        >
          {/* Soft Ambient Refraction Aura behind Frosted Glass */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-6 -bottom-6 rounded-[2.5rem] bg-gradient-to-tr from-[#6257FF]/12 via-[#A855F7]/10 to-sky-400/14 dark:from-[#6257FF]/20 dark:via-[#A855F7]/15 dark:to-sky-500/15 blur-2xl opacity-80"
          />

          {/* Subtle Stacked Frosted Backing Layer for Glass Depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-x-6 -bottom-3 h-10 rounded-b-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-white/60 dark:border-white/10 shadow-sm"
          />

          {/* Desktop Flanking Previous / Next Glass Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white/75 dark:bg-slate-900/75 hover:bg-white dark:hover:bg-slate-800 backdrop-blur-xl border border-white/85 dark:border-white/15 shadow-lg shadow-slate-900/5 dark:shadow-black/40 text-slate-700 dark:text-slate-200 hover:text-[#6257FF] dark:hover:text-[#818CF8] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer absolute -left-5 top-1/2 -translate-y-1/2 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF]"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-white/75 dark:bg-slate-900/75 hover:bg-white dark:hover:bg-slate-800 backdrop-blur-xl border border-white/85 dark:border-white/15 shadow-lg shadow-slate-900/5 dark:shadow-black/40 text-slate-700 dark:text-slate-200 hover:text-[#6257FF] dark:hover:text-[#818CF8] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer absolute -right-5 top-1/2 -translate-y-1/2 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF]"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Main Frosted Glass Viewport */}
          <div className="relative rounded-3xl overflow-hidden bg-white/60 dark:bg-slate-900/55 backdrop-blur-2xl border border-white/85 dark:border-white/15 shadow-[0_20px_60px_-15px_rgba(98,87,255,0.12)] dark:shadow-[0_24px_64px_-16px_rgba(0,0,0,0.55)]">
            {/* Subtle Inner Top Specular Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white dark:via-white/30 to-transparent"
            />

            {/* Sliding Track */}
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform motion-reduce:transition-none"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              aria-live="polite"
            >
              {TESTIMONIALS.map((item, idx) => (
                <article
                  key={item.id}
                  aria-hidden={idx !== activeIndex}
                  className="w-full shrink-0 p-7 sm:p-10 lg:p-12 flex flex-col justify-between min-h-[300px] sm:min-h-[320px]"
                >
                  <div>
                    {/* Top Row: Frosted Quote Icon, Unboxed Service Metadata, and Rating */}
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-2xl bg-white/80 dark:bg-white/10 backdrop-blur-md border border-white dark:border-white/15 shadow-xs flex items-center justify-center text-[#6257FF] dark:text-[#A5B4FC] shrink-0">
                          <Quote className="w-5 h-5" />
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
                          <span className="font-semibold text-slate-900 dark:text-white">
                            {item.service}
                          </span>
                          <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
                            ·
                          </span>
                          <span>{item.outcome}</span>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-1 text-amber-400"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                      </div>
                    </div>

                    {/* Quote Body */}
                    <blockquote className="font-display text-lg sm:text-xl lg:text-[23px] font-medium text-slate-800 dark:text-slate-100 leading-relaxed tracking-[-0.01em] max-w-4xl">
                      “{item.quote}”
                    </blockquote>
                  </div>

                  {/* Attribution Footer separated by Hairline Frosted Divider */}
                  <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.avatarGradient} p-0.5 shadow-md shrink-0`}
                      >
                        <div className="w-full h-full rounded-[14px] bg-white/15 backdrop-blur-xs flex items-center justify-center font-display text-sm font-bold text-white tracking-wider">
                          {getInitials(item.clientName)}
                        </div>
                      </div>

                      <div>
                        <div className="font-display text-base font-bold text-slate-900 dark:text-white leading-tight">
                          {item.clientName}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                          <span>{item.role}</span>
                          <span aria-hidden="true" className="text-slate-400 dark:text-slate-500">
                            ·
                          </span>
                          <span className="font-semibold text-[#6257FF] dark:text-[#A5B4FC]">
                            {item.company}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Interactive Slider Controls & Client Selector Strip */}
        <div className="max-w-5xl mx-auto mt-7 flex flex-col sm:flex-row items-center justify-between gap-5 px-1">
          {/* Quick-Select Client Switcher */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {TESTIMONIALS.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 backdrop-blur-md border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] ${
                    isActive
                      ? 'bg-white/85 dark:bg-slate-800/90 text-[#6257FF] dark:text-[#A5B4FC] border-[#6257FF]/35 dark:border-[#818CF8]/40 shadow-sm'
                      : 'bg-white/40 dark:bg-slate-900/40 text-slate-600 dark:text-slate-300 border-white/60 dark:border-white/10 hover:bg-white/70 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.company}
                </button>
              );
            })}
          </div>

          {/* Mobile Arrows, Pagination Indicators & Auto-Advance Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-white/80 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-[#6257FF] cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose a testimonial">
              {TESTIMONIALS.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View testimonial from ${item.clientName}`}
                    onClick={() => goTo(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-7 bg-[#6257FF] dark:bg-[#818CF8]'
                        : 'w-2 bg-slate-300/80 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-500'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-full bg-white/70 dark:bg-slate-900/70 backdrop-blur-md border border-white/80 dark:border-white/15 text-slate-700 dark:text-slate-200 hover:text-[#6257FF] cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume testimonial auto-slide' : 'Pause testimonial auto-slide'}
              title={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
              className="flex items-center justify-center w-9 h-9 rounded-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-md border border-white/80 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:text-[#6257FF] dark:hover:text-[#818CF8] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
