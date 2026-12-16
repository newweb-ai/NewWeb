import React, { useState } from 'react';
import { Search, PenTool, Cog, Rocket, Check, ChevronDown } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';
import { ProcessStep } from '../types';

export const HowWeWork: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(1);

  const toggleStep = (stepNum: number) => {
    setActiveStep((prev) => (prev === stepNum ? null : stepNum));
  };

  const getStepIcon = (iconName: ProcessStep['icon']) => {
    switch (iconName) {
      case 'search':
        return <Search className="w-6 h-6 text-[#6257FF] dark:text-[#818CF8]" />;
      case 'pen':
        return <PenTool className="w-6 h-6 text-[#A855F7] dark:text-[#C084FC]" />;
      case 'cog':
        return <Cog className="w-6 h-6 text-blue-600 dark:text-sky-400" />;
      case 'rocket':
        return <Rocket className="w-6 h-6 text-[#6257FF] dark:text-[#818CF8]" />;
    }
  };

  const getStepLabel = (stepNum: number) =>
    stepNum === 2 ? 'FREE DEMO' : stepNum === 4 ? '1 MONTH FREE MAINTENANCE' : null;

  const getStepGlow = (stepNum: number) => {
    const isFeaturedDemo = stepNum === 2;
    if (activeStep === stepNum) {
      return isFeaturedDemo
        ? 'border-[#6257FF] dark:border-[#818CF8] ring-2 ring-[#6257FF]/20 dark:ring-[#818CF8]/25 shadow-xl shadow-[#6257FF]/25 dark:shadow-[#6257FF]/20 lg:scale-[1.03] bg-gradient-to-b from-[#F5F3FF]/85 via-white to-white dark:from-indigo-950/45 dark:via-slate-900/95 dark:to-slate-900/95'
        : 'border-[#6257FF] dark:border-[#818CF8] shadow-lg shadow-[#6257FF]/25 dark:shadow-[#6257FF]/20 lg:scale-[1.03] bg-white dark:bg-slate-900/95';
    }
    if (isFeaturedDemo) {
      return 'border-[#6257FF]/45 dark:border-[#818CF8]/45 bg-gradient-to-b from-[#F8F6FF]/90 via-white to-white dark:from-indigo-950/35 dark:via-slate-900/90 dark:to-slate-900/90 shadow-md shadow-[#6257FF]/10 hover:border-[#6257FF] dark:hover:border-[#818CF8]';
    }
    return 'border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900/90 hover:border-slate-300 dark:hover:border-slate-700';
  };

  const renderStepBody = (step: ProcessStep) => (
    <>
      <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
        {step.desc}
      </p>

      <div className="space-y-3">
        {step.activities.map((act, i) => (
          <div key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-200">
            <div className="w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mt-0.5 shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>{act}</span>
          </div>
        ))}
      </div>
    </>
  );

  const desktopCurrent = PROCESS_STEPS.find((s) => s.step === activeStep) || PROCESS_STEPS[0];

  return (
    <section id="process" className="py-24 bg-white/30 dark:bg-slate-950/35 relative z-10 overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2FF] dark:bg-indigo-950/70 text-[#6257FF] dark:text-[#818CF8] border border-transparent dark:border-indigo-500/20 text-xs font-bold tracking-wide uppercase mb-3">
            <span>Our Process</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            How We Work
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            From your first conversation to your website going live, we're with you at every step.
          </p>
        </div>

        {/* Mobile / Tablet: Collapsible Accordion */}
        <div className="lg:hidden max-w-2xl mx-auto space-y-4">
          {PROCESS_STEPS.map((step) => {
            const isOpen = activeStep === step.step;
            const isFeaturedDemo = step.step === 2;
            const cardLabel = getStepLabel(step.step);
            const triggerId = `process-mobile-trigger-${step.step}`;
            const panelId = `process-mobile-panel-${step.step}`;

            return (
              <div
                key={step.step}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${getStepGlow(
                  step.step
                )} lg:scale-100`}
              >
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => toggleStep(step.step)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 py-5 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6257FF]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative shrink-0">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors duration-300 ${
                          isOpen || isFeaturedDemo
                            ? 'bg-[#F3EEFF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#818CF8]'
                            : 'bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {getStepIcon(step.icon)}
                      </div>
                      <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#6257FF] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                        {step.step}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span
                          className={`text-xs font-extrabold tracking-wider uppercase ${
                            isOpen || isFeaturedDemo
                              ? 'text-[#6257FF] dark:text-[#818CF8]'
                              : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          Step {step.step} of {PROCESS_STEPS.length}
                        </span>
                        {cardLabel && (
                          <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide uppercase border leading-tight bg-emerald-50 dark:bg-emerald-950/65 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-700/45">
                            {cardLabel}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-base font-extrabold uppercase tracking-tight text-slate-900 dark:text-white leading-snug">
                        {step.title}
                      </h3>
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                      isOpen
                        ? 'bg-[#6257FF] text-white rotate-180'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className="px-5 pb-6 pt-5 border-t border-slate-100 dark:border-slate-800 animate-in fade-in duration-200"
                  >
                    {renderStepBody(step)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop: 4 Steps Horizontal Flow + Details Panel */}
        <div className="hidden lg:block">
          <div className="relative mb-14">
            {/* Animated Connecting Line on Desktop */}
            <div className="absolute top-14 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#6257FF]/30 via-[#A855F7]/40 to-[#6257FF]/30 dark:from-[#818CF8]/25 dark:via-[#C084FC]/35 dark:to-[#818CF8]/25 z-0">
              <div className="w-full h-full bg-gradient-to-r from-transparent via-[#6257FF] dark:via-[#818CF8] to-transparent animate-shimmer-sweep" />
            </div>

            <div className="grid grid-cols-4 gap-7 relative z-10 items-stretch">
              {PROCESS_STEPS.map((step) => {
                const isSelected = desktopCurrent.step === step.step;
                const isFeaturedDemo = step.step === 2;
                const cardLabel = getStepLabel(step.step);

                return (
                  <button
                    type="button"
                    key={step.step}
                    onClick={() => setActiveStep(step.step)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer transition-all duration-300 rounded-3xl px-5 py-7 text-center flex flex-col items-center justify-start border h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] ${getStepGlow(
                      step.step
                    )}`}
                  >
                    {/* Step Icon Badge */}
                    <div className="relative mb-5">
                      <div
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                          isSelected || isFeaturedDemo
                            ? 'bg-[#F3EEFF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#818CF8]'
                            : 'bg-slate-50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {getStepIcon(step.icon)}
                      </div>
                      <div className="absolute -bottom-2 -right-1 w-6 h-6 rounded-full bg-[#6257FF] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                        {step.step}
                      </div>
                    </div>

                    {/* Step Number Kicker */}
                    <span
                      className={`text-xs font-extrabold tracking-wider uppercase mb-1.5 ${
                        isFeaturedDemo || isSelected
                          ? 'text-[#6257FF] dark:text-[#818CF8]'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      STEP {step.step}
                    </span>

                    {/* Step Title */}
                    <h3 className="font-display text-[17px] font-extrabold uppercase tracking-tight text-slate-900 dark:text-white leading-snug">
                      {step.title}
                    </h3>

                    {/* Small Highlighted Label for Steps 2 & 4 Only */}
                    {cardLabel && (
                      <span className="mt-3.5 inline-flex items-center justify-center px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wide uppercase border leading-tight bg-emerald-50 dark:bg-emerald-950/65 text-emerald-700 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-700/45">
                        {cardLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Step Details Panel */}
          <div className="max-w-3xl mx-auto rounded-3xl p-8 bg-white dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 shadow-md dark:shadow-black/30 transition-all duration-300">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800 mb-5">
              <div>
                <span className="text-xs font-bold text-[#6257FF] dark:text-[#818CF8] tracking-wider uppercase block mb-1">
                  Step {desktopCurrent.step} of 4
                </span>
                <h4 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {desktopCurrent.title}
                </h4>
              </div>
              {desktopCurrent.highlight && (
                <div
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-lg border shrink-0 ${
                    desktopCurrent.step === 2
                      ? 'bg-[#F3EEFF] dark:bg-indigo-950/70 text-[#6257FF] dark:text-[#818CF8] border-[#6257FF]/20 dark:border-[#818CF8]/30'
                      : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-700/40'
                  }`}
                >
                  {desktopCurrent.highlight}
                </div>
              )}
            </div>

            {renderStepBody(desktopCurrent)}
          </div>
        </div>
      </div>
    </section>
  );
};
