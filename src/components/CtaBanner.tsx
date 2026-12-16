import React from 'react';
import { ArrowRight, MessageCircle, MessageSquare, Check } from 'lucide-react';
import { BUSINESS_CONTACT } from '../data/legalContent';

interface CtaBannerProps {
  onOpenDemoModal: () => void;
}

const WHATSAPP_URL = `https://wa.me/${BUSINESS_CONTACT.whatsappPhone}?text=${encodeURIComponent("Hi New Web team, I'd like to discuss a project!")}`;

export const CtaBanner: React.FC<CtaBannerProps> = ({
  onOpenDemoModal
}) => {
  return (
    <section id="book-demo" className="py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#F3EEFF]/90 via-[#EAF2FF]/90 to-white/95 dark:from-slate-900/95 dark:via-indigo-950/70 dark:to-slate-900/95 border border-slate-200/80 dark:border-slate-800 p-8 sm:p-12 lg:p-16 shadow-xl shadow-[#6257FF]/5 dark:shadow-black/35">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Copy & CTAs */}
            <div className="lg:col-span-7 text-left">
              <span className="text-xs sm:text-sm font-bold text-[#6257FF] dark:text-[#818CF8] tracking-wider uppercase block mb-2">
                Let's Build Something Amazing
              </span>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight mb-4">
                Book Your Free Demo
              </h2>

              <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                Share your project details and let's discuss how we can bring your idea to life with bespoke web design, e-commerce, and AI innovation.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  onClick={onOpenDemoModal}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] active:scale-[0.98] shadow-lg shadow-[#6257FF]/25 hover:shadow-xl hover:shadow-[#6257FF]/35 transition-all duration-200 cursor-pointer"
                >
                  <span>Book Your Free Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 self-center hidden sm:block">
                  Or
                </div>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-slate-700 dark:text-slate-100 bg-white/90 dark:bg-slate-800/90 hover:bg-white dark:hover:bg-slate-800 active:scale-[0.98] border border-slate-200 dark:border-slate-700 shadow-sm transition-all duration-200 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#15803D] dark:text-emerald-400" aria-hidden="true" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Card: Free Consultation Overview */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-sm bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xl dark:shadow-black/40">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-[#6257FF]/10 dark:bg-indigo-950/80 flex items-center justify-center text-[#6257FF] dark:text-[#818CF8]">
                      <MessageSquare className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">Free Consultation</div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400">Completely Free · No Obligation</div>
                    </div>
                  </div>
                  <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-400 flex items-center justify-center" aria-hidden="true">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-3 mb-5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6257FF] dark:bg-[#818CF8] mt-1.5 shrink-0" />
                    <span>
                      <strong className="font-bold text-slate-900 dark:text-white">Understand Your Requirements</strong> – We listen to your ideas and understand what you need.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6257FF] dark:bg-[#818CF8] mt-1.5 shrink-0" />
                    <span>
                      <strong className="font-bold text-slate-900 dark:text-white">Discuss Your Website</strong> – We explain how we can bring your idea to life and walk you through the possibilities.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6257FF] dark:bg-[#818CF8] mt-1.5 shrink-0" />
                    <span>
                      <strong className="font-bold text-slate-900 dark:text-white">Clear Pricing &amp; Next Steps</strong> – We explain the cost, what is included, and how we can move forward.
                    </span>
                  </div>
                </div>

                <button
                  onClick={onOpenDemoModal}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-[#6257FF] dark:text-[#818CF8] bg-[#EAF2FF] dark:bg-indigo-950/70 hover:bg-[#6257FF] dark:hover:bg-[#6257FF] hover:text-white dark:hover:text-white transition-colors duration-200 text-center cursor-pointer"
                >
                  Let&apos;s Talk
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
