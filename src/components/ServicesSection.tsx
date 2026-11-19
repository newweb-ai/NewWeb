import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Layout,
  ShoppingCart,
  Bot,
  Search,
  Megaphone,
  Briefcase,
  Store
} from 'lucide-react';
import {
  SERVICE_OFFERINGS,
  SERVICES_SECTION_COPY,
  ServiceOffering
} from '../data/servicesData';
import { ServiceId } from '../data/serviceAssets';

interface ServicesSectionProps {
  onOpenDemoModal: () => void;
}

const SERVICE_ICONS: Record<ServiceId, React.ComponentType<{ className?: string }>> = {
  'website-design': Layout,
  'ecommerce': ShoppingCart,
  'ai-chatbots': Bot,
  'ai-seo': Search,
  'marketing-sales': Megaphone,
  'ca-business': Briefcase,
  'signage-branding': Store
};

type RevealCallback = () => void;

const revealSubscribers = new Map<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = revealSubscribers.get(entry.target);
            if (cb) {
              cb();
              revealSubscribers.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -48px 0px'
      }
    );
  }
  return sharedObserver;
}

interface RevealOnScrollProps {
  children: React.ReactNode | ((isVisible: boolean) => React.ReactNode);
  delayMs?: number;
  className?: string;
  forceVisible?: boolean;
}

const RevealOnScroll: React.FC<RevealOnScrollProps> = ({
  children,
  delayMs = 0,
  className = '',
  forceVisible = false
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(forceVisible);

  useEffect(() => {
    if (forceVisible) {
      setIsVisible(true);
    }
  }, [forceVisible]);

  useEffect(() => {
    if (isVisible) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(true);
      return;
    }

    const node = ref.current;
    const observer = getSharedObserver();
    if (!node || !observer) {
      setIsVisible(true);
      return;
    }

    revealSubscribers.set(node, () => setIsVisible(true));
    observer.observe(node);

    return () => {
      revealSubscribers.delete(node);
      observer.unobserve(node);
    };
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {typeof children === 'function' ? children(isVisible) : children}
    </div>
  );
};

interface ServiceImageFrameProps {
  service: ServiceOffering;
  eager?: boolean;
}

const ServiceImageFrame: React.FC<ServiceImageFrameProps> = ({ service, eager = false }) => {
  const [hasError, setHasError] = useState(false);
  const FallbackIcon = SERVICE_ICONS[service.id];

  return (
    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md">
      {!hasError ? (
        <img
          src={service.imageSrc}
          alt={service.imageAlt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div
          className={`w-full h-full bg-gradient-to-br ${service.accent.softBg} dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 flex flex-col items-center justify-center p-6 text-center`}
        >
          <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-200/80 dark:border-slate-700 flex items-center justify-center mb-3">
            <FallbackIcon className={`w-7 h-7 ${service.accent.text}`} />
          </div>
          <span className="font-display text-sm font-black uppercase tracking-tight text-slate-900 dark:text-white">
            {service.heading}
          </span>
        </div>
      )}
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenDemoModal }) => {
  const [activeJumpId, setActiveJumpId] = useState<ServiceId>('website-design');
  const [targetedServiceId, setTargetedServiceId] = useState<ServiceId | null>(null);

  useEffect(() => {
    const handleHeroCardSelect = (event: Event) => {
      const customEvent = event as CustomEvent<ServiceId>;
      if (customEvent.detail) {
        setActiveJumpId(customEvent.detail);
        setTargetedServiceId(customEvent.detail);
      }
    };

    window.addEventListener('newweb:select-service', handleHeroCardSelect);
    return () => window.removeEventListener('newweb:select-service', handleHeroCardSelect);
  }, []);

  const scrollToService = (id: ServiceId) => {
    setActiveJumpId(id);
    setTargetedServiceId(id);
    const el = document.getElementById(`service-${id}`);
    if (el) {
      const headerHeight =
        document.querySelector('header')?.getBoundingClientRect().height ?? 80;
      const top = el.getBoundingClientRect().top + window.scrollY - (headerHeight + 16);
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  const primaryService = SERVICE_OFFERINGS[0];
  const remainingServices = SERVICE_OFFERINGS.slice(1);

  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 bg-transparent overflow-hidden"
    >

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Editorial Header */}
        <RevealOnScroll className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-xs sm:text-sm font-bold tracking-wide text-[#6257FF] dark:text-[#818CF8] mb-3">
            {SERVICES_SECTION_COPY.positioning}
          </p>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12] mb-5 text-balance">
            {SERVICES_SECTION_COPY.headline}
          </h2>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {SERVICES_SECTION_COPY.intro}
          </p>
        </RevealOnScroll>

        {/* Quick Navigation Bar for All Seven Services */}
        <RevealOnScroll delayMs={80} className="mb-14 sm:mb-16">
          <nav
            aria-label="Service offerings navigation"
            className="flex flex-wrap items-center justify-center gap-2 p-2 rounded-2xl bg-white dark:bg-slate-900/90 border border-slate-200/85 dark:border-slate-800 shadow-sm max-w-5xl mx-auto"
          >
            {SERVICE_OFFERINGS.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              const isSelected = activeJumpId === service.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => scrollToService(service.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] ${
                    isSelected
                      ? 'bg-[#6257FF] text-white shadow-sm shadow-[#6257FF]/25'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{service.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </RevealOnScroll>

        {/* Primary Lead Editorial Showcase: WEBSITE DESIGN & DEVELOPMENT */}
        <RevealOnScroll
          className="mb-12 sm:mb-16"
          forceVisible={targetedServiceId === primaryService.id}
        >
          {(isVisible) => (
            <article
              id={`service-${primaryService.id}`}
              className={`group relative scroll-mt-24 sm:scroll-mt-28 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/85 dark:border-slate-800 ${primaryService.accent.borderHover} shadow-sm hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/30 transition-[box-shadow,border-color,transform] duration-300 overflow-hidden`}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${primaryService.accent.softBg} opacity-55 dark:opacity-5 pointer-events-none`}
                aria-hidden="true"
              />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center p-6 sm:p-8 lg:p-11">
                {/* Visual Showcase (7 cols on desktop) */}
                <div
                  className={`lg:col-span-7 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isVisible
                      ? 'opacity-100 translate-y-0 scale-100'
                      : 'opacity-0 translate-y-4 scale-[0.985]'
                  }`}
                >
                  <ServiceImageFrame service={primaryService} eager />
                </div>

                {/* Editorial Copy & Scope (5 cols on desktop) */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-5'
                  }`}
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight text-slate-950 dark:text-white mb-3">
                    {primaryService.heading}
                  </h3>

                  <p className={`text-sm sm:text-base font-semibold ${primaryService.accent.text} mb-3`}>
                    {primaryService.lead}
                  </p>

                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                    {primaryService.description}
                  </p>

                  <ul className="space-y-2.5 mb-7">
                    {primaryService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium"
                      >
                        <span
                          className={`w-4 h-4 rounded-full ${primaryService.accent.dotBg} text-white flex items-center justify-center shrink-0 mt-0.5`}
                        >
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <button
                      type="button"
                      onClick={onOpenDemoModal}
                      className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 shadow-2xs transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] ${primaryService.accent.buttonHover}`}
                    >
                      <span>Discuss This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}
        </RevealOnScroll>

        {/* Remaining Six Services in Alternating Editorial Panels */}
        <div className="space-y-10 sm:space-y-14">
          {remainingServices.map((service, idx) => {
            const isImageRight = idx % 2 === 0;

            return (
              <RevealOnScroll
                key={service.id}
                delayMs={40}
                forceVisible={targetedServiceId === service.id}
              >
                {(isVisible) => (
                  <article
                    id={`service-${service.id}`}
                    className={`group relative scroll-mt-24 sm:scroll-mt-28 rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200/85 dark:border-slate-800 ${service.accent.borderHover} shadow-xs hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/30 hover:-translate-y-0.5 transition-[box-shadow,border-color,transform] duration-300 overflow-hidden`}
                  >
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${service.accent.softBg} opacity-45 dark:opacity-5 pointer-events-none`}
                      aria-hidden="true"
                    />

                    <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center p-6 sm:p-8 lg:p-10">
                      {/* Image Column */}
                      <div
                        className={`lg:col-span-6 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isImageRight ? 'lg:order-2' : 'lg:order-1'
                        } ${
                          isVisible
                            ? 'opacity-100 translate-y-0 scale-100'
                            : 'opacity-0 translate-y-4 scale-[0.985]'
                        }`}
                      >
                        <ServiceImageFrame service={service} />
                      </div>

                      {/* Copy & Scope Column */}
                      <div
                        className={`lg:col-span-6 flex flex-col justify-center transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isImageRight ? 'lg:order-1' : 'lg:order-2'
                        } ${
                          isVisible
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 translate-y-5'
                        }`}
                      >
                        <h3 className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-black uppercase tracking-tight text-slate-950 dark:text-white mb-2.5">
                          {service.heading}
                        </h3>

                        <p className={`text-sm sm:text-base font-semibold ${service.accent.text} mb-3`}>
                          {service.lead}
                        </p>

                        <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                          {service.description}
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 mb-6">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium"
                            >
                              <span
                                className={`w-4 h-4 rounded-full ${service.accent.dotBg} text-white flex items-center justify-center shrink-0 mt-0.5`}
                              >
                                <Check className="w-2.5 h-2.5 stroke-[3]" />
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {service.note && (
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium border-t border-slate-200/80 dark:border-slate-800 pt-3.5 mb-5">
                            {service.note}
                          </p>
                        )}

                        <div>
                          <button
                            type="button"
                            onClick={onOpenDemoModal}
                            className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 shadow-2xs transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] ${service.accent.buttonHover}`}
                          >
                            <span>Discuss This Service</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )}
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Transition Bridge to How We Work */}
        <RevealOnScroll className="mt-16 sm:mt-20 pt-10 border-t border-slate-200/80 dark:border-slate-800 flex flex-col items-center text-center">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Start with one service or build your full growth roadmap
          </h3>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mb-6">
            Whether you need a custom website today or a connected system spanning commerce, automation, visibility, advisory, and physical branding, we guide every step clearly.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] shadow-md shadow-[#6257FF]/25 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Book Your Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#process"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xs hover:border-[#6257FF] dark:hover:border-indigo-400 hover:text-[#6257FF] dark:hover:text-[#818CF8] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore How We Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};

export default ServicesSection;
