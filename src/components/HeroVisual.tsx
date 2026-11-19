import React, { useState, useEffect, useRef } from 'react';
import {
  Monitor,
  ShoppingCart,
  Bot,
  BarChart3,
  ArrowRight
} from 'lucide-react';

interface HeroVisualProps {
  onOpenDemoModal?: () => void;
  onExploreServices?: () => void;
}

interface OrbitCard {
  id: string;
  serviceId: 'website-design' | 'ecommerce' | 'ai-chatbots' | 'ai-seo';
  title: string;
  ariaLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
  initialAngle: number; // in radians
  href: string;
}

const CARDS_DATA: OrbitCard[] = [
  {
    id: 'web-design',
    serviceId: 'website-design',
    title: 'WEBSITE DESIGN',
    ariaLabel: 'Go to Website Design & Development service',
    icon: Monitor,
    iconBg: 'bg-sky-50 border-sky-300 text-sky-600',
    iconColor: 'text-sky-600',
    initialAngle: -Math.PI / 2, // Top
    href: '#service-website-design'
  },
  {
    id: 'ai-chatbots',
    serviceId: 'ai-chatbots',
    title: 'AI CHATBOTS',
    ariaLabel: 'Go to AI Chatbots & Solutions service',
    icon: Bot,
    iconBg: 'bg-purple-50 border-purple-300 text-purple-600',
    iconColor: 'text-purple-600',
    initialAngle: -0.15, // Upper-right
    href: '#service-ai-chatbots'
  },
  {
    id: 'ai-seo',
    serviceId: 'ai-seo',
    title: 'AI SEO',
    ariaLabel: 'Go to AI SEO & Digital Visibility service',
    icon: BarChart3,
    iconBg: 'bg-indigo-50 border-indigo-300 text-indigo-600',
    iconColor: 'text-indigo-600',
    initialAngle: 0.85, // Lower-right
    href: '#service-ai-seo'
  },
  {
    id: 'e-commerce',
    serviceId: 'ecommerce',
    title: 'E-COMMERCE',
    ariaLabel: 'Go to E-Commerce service',
    icon: ShoppingCart,
    iconBg: 'bg-pink-50 border-pink-300 text-pink-600',
    iconColor: 'text-pink-600',
    initialAngle: Math.PI * 0.95, // Mid-left
    href: '#service-ecommerce'
  }
];

export const HeroVisual: React.FC<HeroVisualProps> = ({ onOpenDemoModal, onExploreServices }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Time-based orbital angle
  const [angleOffset, setAngleOffset] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Check reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Orbital animation loop (gentle, slow, silky-smooth: ~36s per full rotation)
  useEffect(() => {
    if (prefersReducedMotion) return;

    let animId: number;
    let lastTime = performance.now();

    const animate = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      if (!isPaused) {
        // 2*PI / 36s = ~0.174 rad/sec
        setAngleOffset((prev) => (prev + delta * 0.17) % (2 * Math.PI));
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, prefersReducedMotion]);

  // Mouse move parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth < 1024) return;
      const xNorm = (e.clientX / window.innerWidth) - 0.5;
      const yNorm = (e.clientY / window.innerHeight) - 0.5;
      setMouseParallax({ x: xNorm * 22, y: yNorm * 18 });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const [orbitRadii, setOrbitRadii] = useState({ rx: 295, ry: 145 });

  // Responsive orbit radii to ensure cards stay fully inside visible area without covering laptop
  useEffect(() => {
    const updateRadii = () => {
      if (window.innerWidth < 640) {
        setOrbitRadii({ rx: 160, ry: 88 });
      } else if (window.innerWidth < 1024) {
        setOrbitRadii({ rx: 225, ry: 115 });
      } else {
        setOrbitRadii({ rx: 295, ry: 145 });
      }
    };
    updateRadii();
    window.addEventListener('resize', updateRadii);
    return () => window.removeEventListener('resize', updateRadii);
  }, []);

  // Geometry configuration for the 3D tilted elliptical orbit
  const { rx, ry } = orbitRadii;
  const orbitTiltAngle = -0.18;

  // Calculate card position and natural depth layering
  const getCardStyle = (initialAngle: number) => {
    const currentAngle = prefersReducedMotion
      ? initialAngle
      : initialAngle + angleOffset;

    // Parametric ellipse
    const rawX = rx * Math.cos(currentAngle);
    const rawY = ry * Math.sin(currentAngle);

    // Rotate along the tilted plane
    const cosTilt = Math.cos(orbitTiltAngle);
    const sinTilt = Math.sin(orbitTiltAngle);
    const x = rawX * cosTilt - rawY * sinTilt;
    const y = rawX * sinTilt + rawY * cosTilt;

    // Depth factor: sin(currentAngle)
    // When sin(angle) >= 0: in front of laptop (foreground)
    // When sin(angle) < 0: passing behind laptop (background)
    const sinA = Math.sin(currentAngle);
    const isForeground = sinA >= -0.10;

    // Natural depth layering: card passing behind becomes slightly smaller and less prominent,
    // then returns to foreground naturally.
    const depthRatio = (sinA + 1) / 2; // 0 (far back) to 1 (front)
    const scale = 0.90 + 0.14 * depthRatio; // 0.90 behind to 1.04 in front
    const opacity = 0.88 + 0.12 * depthRatio; // 0.88 behind to 1.0 in front
    const zIndex = isForeground ? 30 : 10;

    return {
      x,
      y,
      scale,
      opacity,
      zIndex,
      isForeground
    };
  };

  const handleCardNavigate = (
    e: React.MouseEvent<HTMLButtonElement>,
    card: OrbitCard
  ) => {
    e.stopPropagation();
    window.dispatchEvent(
      new CustomEvent('newweb:select-service', { detail: card.serviceId })
    );

    const target = document.querySelector(card.href);
    if (target) {
      const headerHeight =
        document.querySelector('header')?.getBoundingClientRect().height ?? 80;
      const top =
        target.getBoundingClientRect().top + window.scrollY - (headerHeight + 16);
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full flex items-center justify-center select-none py-6 lg:py-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        minHeight: '580px',
        perspective: '1400px'
      }}
    >
      {/* Ambient Pearl-Violet/Cyan Lighting Orbs */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
        <div className="w-[420px] sm:w-[580px] h-[420px] sm:h-[580px] rounded-full bg-gradient-to-tr from-[#6257FF]/12 via-[#C084FC]/15 to-[#38BDF8]/10 blur-3xl opacity-80 dark:opacity-50" />
        <div className="absolute w-[300px] sm:w-[460px] h-[300px] sm:h-[460px] rounded-full bg-white/70 dark:bg-indigo-950/35 blur-2xl" />
      </div>

      {/* Main 3D Container with Parallax & Scroll Reactivity */}
      <div
        className="relative w-[360px] sm:w-[520px] md:w-[620px] lg:w-[700px] h-[480px] sm:h-[540px] lg:h-[580px] flex items-center justify-center transition-transform duration-500 ease-out"
        style={{
          transform: `translateX(${mouseParallax.x * 0.75}px) translateY(${mouseParallax.y * 0.75 + scrollY * 0.03}px)`
        }}
      >

        {/* ========================================================
            HOLOGRAPHIC CONCENTRIC GLASS PEDESTAL / BASE
            ======================================================== */}
        <div
          className="absolute bottom-2 sm:bottom-4 w-[300px] sm:w-[480px] lg:w-[580px] h-[120px] sm:h-[160px] pointer-events-none flex items-center justify-center -z-10"
          style={{
            transform: 'rotateX(72deg) translateY(60px)'
          }}
        >
          {/* Ground soft shadow */}
          <div className="absolute w-[85%] h-[70%] rounded-[100%] bg-gradient-to-b from-[#6257FF]/20 via-[#1E1B4B]/15 to-transparent blur-2xl" />

          {/* Outer luminous glow ring */}
          <div className="absolute w-[98%] h-[92%] rounded-[100%] border border-cyan-300/40 bg-gradient-to-r from-cyan-400/10 via-purple-400/15 to-blue-400/10 shadow-[0_0_35px_rgba(56,189,248,0.25)]" />

          {/* Middle iridescent glass ring */}
          <div className="absolute w-[80%] h-[76%] rounded-[100%] border-2 border-white/70 bg-gradient-to-tr from-white/40 via-purple-200/25 to-cyan-100/30 shadow-[0_0_25px_rgba(192,132,252,0.35)] backdrop-blur-xs" />

          {/* Inner bright neon rim */}
          <div className="absolute w-[62%] h-[60%] rounded-[100%] border border-[#6257FF]/40 shadow-[0_0_20px_rgba(98,87,255,0.4)]" />

          {/* Concentric core pulse */}
          <div className="absolute w-[44%] h-[42%] rounded-[100%] bg-gradient-to-r from-cyan-200/40 via-white/70 to-purple-200/40 blur-xs" />
        </div>

        {/* ========================================================
            3D LUMINOUS ELLIPTICAL ORBIT RINGS & GLOW
            ======================================================== */}
        <div
          className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-visible"
          style={{
            transform: `rotateZ(${orbitTiltAngle * (180 / Math.PI)}deg) rotateX(64deg)`
          }}
        >
          {/* Outer glowing elliptical ring with neon gradient */}
          <svg
            className="w-[360px] sm:w-[560px] md:w-[660px] lg:w-[760px] h-auto overflow-visible"
            viewBox="0 0 760 420"
            fill="none"
          >
            <defs>
              <linearGradient id="orbitGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
                <stop offset="35%" stopColor="#C084FC" stopOpacity="0.95" />
                <stop offset="70%" stopColor="#818CF8" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.8" />
              </linearGradient>

              <filter id="neonBlur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="6" result="blur1" />
                <feGaussianBlur stdDeviation="14" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur2" />
                  <feMergeNode in="blur1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Diffused outer glow */}
            <ellipse
              cx="380"
              cy="210"
              rx="350"
              ry="170"
              stroke="url(#orbitGlowGrad)"
              strokeWidth="11"
              strokeOpacity="0.25"
              filter="url(#neonBlur)"
            />

            {/* Sharp neon core tube */}
            <ellipse
              cx="380"
              cy="210"
              rx="350"
              ry="170"
              stroke="url(#orbitGlowGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />

            {/* Secondary inner luminous accent track */}
            <ellipse
              cx="380"
              cy="210"
              rx="315"
              ry="152"
              stroke="#FFFFFF"
              strokeWidth="1.2"
              strokeOpacity="0.45"
              strokeDasharray="6 12"
            />
          </svg>
        </div>

        {/* ========================================================
            GLOSSY FLOATING CHROME & PEARL SPHERES (5 Spheres)
            ======================================================== */}
        {/* Sphere 1: Left-mid near E-commerce */}
        <div
          className="absolute z-25 pointer-events-none transition-transform duration-700 animate-float-gentle"
          style={{
            left: '3%',
            top: '42%',
            transform: `translate(${mouseParallax.x * -0.4}px, ${mouseParallax.y * -0.4}px)`
          }}
        >
          <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full relative shadow-lg shadow-purple-900/15 overflow-hidden bg-radial from-[#FFFFFF] via-[#DDD6FE] to-[#7C3AED]">
            {/* Specular Glare */}
            <div className="absolute top-1 left-1.5 w-3 h-2 rounded-full bg-white blur-[0.6px] rotate-[-25deg] opacity-90" />
            {/* Ambient Cyan Reflection */}
            <div className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#38BDF8] blur-[2px] opacity-60" />
          </div>
        </div>

        {/* Sphere 2: Top-left on the orbit ring */}
        <div
          className="absolute z-15 pointer-events-none transition-transform duration-700 animate-float-medium"
          style={{
            left: '20%',
            top: '12%',
            transform: `translate(${mouseParallax.x * -0.2}px, ${mouseParallax.y * -0.2}px)`
          }}
        >
          <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full relative shadow-md shadow-indigo-900/15 overflow-hidden bg-radial from-[#FFFFFF] via-[#E0E7FF] to-[#6366F1]">
            <div className="absolute top-1 left-1 w-2.5 h-1.5 rounded-full bg-white blur-[0.5px] opacity-95" />
            <div className="absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full bg-[#C084FC] blur-[1px] opacity-50" />
          </div>
        </div>

        {/* Sphere 3: Behind laptop top-right on the orbit */}
        <div
          className="absolute z-15 pointer-events-none transition-transform duration-700 animate-float-high"
          style={{
            right: '22%',
            top: '14%',
            transform: `translate(${mouseParallax.x * 0.3}px, ${mouseParallax.y * 0.3}px)`
          }}
        >
          <div className="w-5 h-5 sm:w-7 sm:h-7 rounded-full relative shadow-md shadow-purple-900/15 overflow-hidden bg-radial from-[#FFFFFF] via-[#F3E8FF] to-[#A855F7]">
            <div className="absolute top-0.5 left-1 w-2 h-1 rounded-full bg-white opacity-90" />
            <div className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-[#38BDF8] blur-[1px] opacity-50" />
          </div>
        </div>

        {/* Sphere 4: Far-right mid between AI Chatbots and AI SEO */}
        <div
          className="absolute z-25 pointer-events-none transition-transform duration-700 animate-float-medium"
          style={{
            right: '2%',
            top: '36%',
            transform: `translate(${mouseParallax.x * 0.5}px, ${mouseParallax.y * 0.5}px)`
          }}
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full relative shadow-xl shadow-cyan-900/15 overflow-hidden bg-radial from-[#FFFFFF] via-[#E0F2FE] to-[#38BDF8]">
            <div className="absolute top-1.5 left-2 w-3.5 h-2.5 rounded-full bg-white blur-[0.6px] rotate-[-20deg] opacity-95" />
            <div className="absolute bottom-1 right-1.5 w-4 h-4 rounded-full bg-[#C084FC] blur-[2px] opacity-55" />
          </div>
        </div>

        {/* Sphere 5: Lower-front floating over pedestal */}
        <div
          className="absolute z-35 pointer-events-none transition-transform duration-700 animate-float-gentle"
          style={{
            left: '32%',
            bottom: '12%',
            transform: `translate(${mouseParallax.x * -0.5}px, ${mouseParallax.y * -0.5}px)`
          }}
        >
          <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-full relative shadow-lg shadow-purple-900/20 overflow-hidden bg-radial from-[#FFFFFF] via-[#EDE9FE] to-[#8B5CF6]">
            <div className="absolute top-1 left-1.5 w-2.5 h-1.5 rounded-full bg-white blur-[0.5px] opacity-95" />
            <div className="absolute bottom-0.5 right-1 w-3 h-3 rounded-full bg-[#38BDF8] blur-[1px] opacity-60" />
          </div>
        </div>

        {/* ========================================================
            REALISTIC SILVER MACBOOK LAPTOP (Using exact uploaded asset)
            Screen visibly displays: "Get a Website that will bring you clients"
            ======================================================== */}
        <div
          className="relative z-20 transition-transform duration-700 ease-out flex items-center justify-center pointer-events-none"
          style={{
            transform: `translateY(${prefersReducedMotion ? '0px' : '-4px'}) translate(${mouseParallax.x * 0.15}px, ${mouseParallax.y * 0.12}px)`
          }}
        >
          <div className="relative w-[340px] sm:w-[460px] md:w-[540px] lg:w-[600px] xl:w-[640px] max-w-full animate-float-gentle select-none">
            <img
              src="/assets/aistudio/laptop_transparent.png"
              alt="Get a Website that will bring you clients"
              className="w-full h-auto object-contain drop-shadow-2xl"
              draggable={false}
              loading="eager"
            />
          </div>
        </div>

        {/* ========================================================
            FOUR FLOATING FROSTED GLASS SERVICE CARDS
            (Orbiting along the 3D tilted elliptical path with realistic depth)
            ======================================================== */}
        {CARDS_DATA.map((card) => {
          const style = getCardStyle(card.initialAngle);
          const Icon = card.icon;

          return (
            <div
              key={card.id}
              className="absolute pointer-events-auto transition-transform duration-300 ease-out hover:scale-105 active:scale-95"
              style={{
                transform: `translate(${style.x}px, ${style.y}px) scale(${style.scale})`,
                zIndex: style.zIndex,
                opacity: style.opacity,
                transition: prefersReducedMotion ? 'transform 0.2s ease' : 'none'
              }}
            >
              {/* Entire Floating Card is Clickable */}
              <button
                type="button"
                onClick={(e) => handleCardNavigate(e, card)}
                aria-label={card.ariaLabel}
                className="group relative rounded-2xl sm:rounded-3xl p-4 sm:p-5 lg:p-5.5 flex items-center gap-3.5 sm:gap-4.5 bg-white dark:bg-slate-900/95 border-2 border-slate-200/95 dark:border-slate-700/90 transition-all duration-300 cursor-pointer hover:-translate-y-1 hover:shadow-[0_24px_48px_-12px_rgba(98,87,255,0.28)] hover:border-[#6257FF]/70 dark:hover:border-indigo-400/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] focus-visible:ring-offset-2 text-left"
                style={{
                  boxShadow: style.isForeground
                    ? '0 24px 50px -12px rgba(15, 23, 42, 0.18), 0 4px 12px rgba(15, 23, 42, 0.05)'
                    : '0 12px 28px -10px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.04)'
                }}
              >
                {/* Left Icon Badge (Larger, High-Contrast) */}
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-15 lg:h-15 rounded-xl sm:rounded-2xl flex items-center justify-center border-2 shadow-xs transition-transform duration-300 group-hover:scale-110 shrink-0 dark:bg-slate-800 dark:border-slate-700 ${card.iconBg}`}
                >
                  <Icon className={`w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 ${card.iconColor} dark:brightness-125`} />
                </div>

                {/* Card Title - Large, Bold, Opaque, Readable at a Glance */}
                <div className="text-left pr-1 sm:pr-2">
                  <span className="text-sm sm:text-base lg:text-lg font-black text-slate-950 dark:text-white tracking-tight whitespace-nowrap group-hover:text-[#6257FF] dark:group-hover:text-[#818CF8] transition-colors block">
                    {card.title}
                  </span>
                </div>

                {/* Arrow Circle Button */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-300 flex items-center justify-center transition-all duration-200 group-hover:bg-[#6257FF] group-hover:text-white group-hover:translate-x-0.5 shrink-0 ml-1">
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
              </button>
            </div>
          );
        })}

      </div>
    </div>
  );
};
