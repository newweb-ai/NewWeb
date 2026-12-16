import React from 'react';
import { Lightbulb, Cpu, Globe, Headphones, Sparkles, ShieldCheck } from 'lucide-react';
import { WHY_NEW_WEB } from '../data/content';

export const WhyNewWeb: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'lightbulb':
        return <Lightbulb className="w-6 h-6 text-[#6257FF] dark:text-[#818CF8]" />;
      case 'cpu':
        return <Cpu className="w-6 h-6 text-[#A855F7] dark:text-[#C084FC]" />;
      case 'globe':
        return <Globe className="w-6 h-6 text-blue-600 dark:text-sky-400" />;
      case 'headphones':
        return <Headphones className="w-6 h-6 text-[#6257FF] dark:text-[#818CF8]" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#6257FF] dark:text-[#818CF8]" />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case 'lightbulb':
        return 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-100 dark:border-indigo-500/20';
      case 'cpu':
        return 'bg-[#F3EEFF] dark:bg-purple-950/70 border-purple-100 dark:border-purple-500/20';
      case 'globe':
        return 'bg-blue-50 dark:bg-sky-950/70 border-blue-100 dark:border-sky-500/20';
      case 'headphones':
        return 'bg-violet-50 dark:bg-violet-950/70 border-violet-100 dark:border-violet-500/20';
      default:
        return 'bg-indigo-50 dark:bg-indigo-950/70 border-indigo-100 dark:border-indigo-500/20';
    }
  };

  return (
    <section id="why-us" className="py-24 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EEFF] dark:bg-indigo-950/70 text-[#6257FF] dark:text-[#818CF8] border border-transparent dark:border-indigo-500/20 text-xs font-bold tracking-wide uppercase mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Our Advantage</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Why New Web
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            More than a website. A long-term partner for your digital growth.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {WHY_NEW_WEB.map((item) => (
            <div
              key={item.id}
              className="group bg-white dark:bg-slate-900/90 rounded-3xl p-7 border border-slate-200/80 dark:border-slate-800 hover:border-[#6257FF]/40 dark:hover:border-indigo-400/50 shadow-xs hover:shadow-xl hover:shadow-[#6257FF]/8 dark:hover:shadow-black/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-300 mb-6 group-hover:scale-110 ${getIconBg(
                    item.icon
                  )}`}
                >
                  {getIcon(item.icon)}
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-2 group-hover:text-[#6257FF] dark:group-hover:text-[#818CF8] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300">
                Standard In All Engagements
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
