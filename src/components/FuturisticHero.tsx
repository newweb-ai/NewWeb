import React from 'react';
import {
  ArrowRight,
  Sparkles,
  Layers,
  Globe,
  Compass,
  ChevronDown,
  CircleDot,
  Zap
} from 'lucide-react';

interface FuturisticHeroProps {
  onOpenDemoModal: () => void;
  onExploreServices: () => void;
}

export const FuturisticHero: React.FC<FuturisticHeroProps> = ({
  onOpenDemoModal,
  onExploreServices
}) => {
  return (
    <section
      id="home"
      className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden min-h-[92vh] flex flex-col justify-center bg-transparent"
    >
      {/* Background Soft Atmospheric Ambient Glows */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-[#F3EEFF]/75 rounded-full blur-3xl opacity-70 pointer-events-none -z-10" />
      <div className="absolute top-28 right-1/4 w-[550px] h-[550px] bg-[#EAF2FF]/80 rounded-full blur-3xl opacity-75 pointer-events-none -z-10" />
      <div className="absolute top-1/2 right-12 w-80 h-80 bg-[#6257FF]/10 rounded-full blur-3xl opacity-50 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[500px]">
          
          {/* Left Column: Brand Copy, Headline & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 mb-4">
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-slate-500">
                From First Idea to Final Launch.
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.2rem] font-black tracking-tight text-slate-900 leading-[1.05] mb-4 text-balance">
              YOU THINK,<br />
              <span className="gradient-text-electric">WE CREATE!</span>
            </h1>

            {/* Supporting Line */}
            <p className="text-base sm:text-xl font-bold text-[#6257FF] tracking-tight mb-3">
              Websites. Online Stores. AI Solutions.
            </p>

            {/* Description */}
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              Premium websites, online stores, and AI solutions built to move your business forward.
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
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-700 bg-white/90 hover:bg-white active:scale-[0.98] border border-slate-200/90 shadow-xs hover:border-slate-300 transition-all duration-200 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#6257FF]" />
                <span>Explore Our Services</span>
              </button>
            </div>

            {/* Trust Markers / Badges */}
            <div className="pt-6 border-t border-slate-200/70 flex flex-wrap items-center gap-6 sm:gap-8 text-xs sm:text-sm font-medium text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#EAF2FF] text-[#6257FF] flex items-center justify-center shadow-xs">
                  <Layers className="w-3.5 h-3.5" />
                </div>
                <span>Modern Design</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-[#F3EEFF] text-[#A855F7] flex items-center justify-center shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <span>AI-Powered</span>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shadow-xs">
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <span>Global Clients</span>
              </div>
            </div>
          </div>

          {/* Right Column: Generous Negative Space & Interactive Environmental Telemetry Card */}
          <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end justify-center min-h-[380px]">
            {/* Elegant Translucent Glass HUD Panel (Revealing the 3D scene behind it) */}
            <div className="w-full max-w-[380px] rounded-3xl p-6 sm:p-7 bg-white/60 backdrop-blur-xl border border-white/80 shadow-2xl shadow-indigo-950/5 text-left transition-all duration-300">
              
              {/* Header Status */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#6257FF] to-[#A855F7] flex items-center justify-center text-white shadow-xs">
                    <Zap className="w-4 h-4 text-cyan-200" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 leading-tight">
                      NewWeb Digital Architecture
                    </h3>
                    <div className="text-[10px] text-slate-500 font-medium">
                      Four-Dimensional Offering
                    </div>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-[#6257FF] text-[10px] font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6257FF]" />
                  <span>3D Live Space</span>
                </div>
              </div>

              {/* Four Architectural Core Services */}
              <div className="space-y-2.5 mb-5">
                {[
                  { num: '01', title: 'Website Design & Development', desc: 'High-performance interactive frontends', color: 'text-sky-600' },
                  { num: '02', title: 'E-commerce Development', desc: 'Frictionless conversion & localized checkout', color: 'text-[#6257FF]' },
                  { num: '03', title: 'AI Chatbots', desc: 'Autonomous brand concierges on WhatsApp & Web', color: 'text-purple-600' },
                  { num: '04', title: 'AI SEO', desc: 'Generative engine & organic search visibility', color: 'text-[#6257FF]' }
                ].map((s) => (
                  <div
                    key={s.num}
                    className="p-2.5 rounded-xl bg-white/80 border border-slate-200/70 flex items-center gap-3 hover:border-[#6257FF]/40 transition-colors"
                  >
                    <span className={`font-mono text-xs font-black ${s.color}`}>
                      {s.num}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-800 truncate">
                        {s.title}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {s.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <button
                onClick={onExploreServices}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] active:scale-[0.98] shadow-md shadow-[#6257FF]/25 transition-all cursor-pointer"
              >
                <span>Enter Four Service Worlds</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="pt-10 sm:pt-14 flex flex-col items-center justify-center text-slate-400">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onExploreServices();
            }}
            className="flex flex-col items-center gap-1.5 text-xs font-semibold tracking-wide text-slate-500 hover:text-[#6257FF] transition-colors cursor-pointer group"
          >
            <div className="w-5 h-8 rounded-full border-2 border-slate-300 group-hover:border-[#6257FF] flex items-start justify-center p-1 transition-colors">
              <span className="w-1 h-2 bg-slate-400 group-hover:bg-[#6257FF] rounded-full animate-bounce" />
            </div>
            <span>Scroll down to navigate through the 3D futuristic environment</span>
            <ChevronDown className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};
