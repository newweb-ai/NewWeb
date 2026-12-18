import React from 'react';
import { Sparkles } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/content';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F3EEFF] dark:bg-purple-950/60 text-[#A855F7] dark:text-[#C084FC] border border-transparent dark:border-purple-500/20 text-xs font-bold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Leadership</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            The Minds Behind New Web
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            A passionate team combining creativity, technology, and strategy.
          </p>
        </div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="group bg-white dark:bg-slate-900/90 rounded-3xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 hover:border-[#6257FF]/40 dark:hover:border-indigo-400/50 shadow-xs hover:shadow-xl hover:shadow-[#6257FF]/8 dark:hover:shadow-black/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              <div className="flex-1 flex flex-col">
                {/* Portrait Container */}
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 bg-gradient-to-tr from-slate-100 via-slate-50 to-[#F3EEFF] dark:from-slate-800 dark:via-slate-900 dark:to-indigo-950/60 border border-slate-200/70 dark:border-slate-700/70 flex items-center justify-center group-hover:scale-[1.02] transition-transform duration-300">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    /* Stylized Modern Avatar Placeholder */
                    <div className={`w-24 h-24 rounded-full bg-gradient-to-tr ${member.avatarGradient} p-1 shadow-lg flex items-center justify-center text-white`}>
                      <div className="w-full h-full rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center font-display text-2xl font-bold tracking-wider">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                    </div>
                  )}

                  {/* Corner Label */}
                  <div className="absolute bottom-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs px-2.5 py-1 rounded-md text-[10px] font-semibold text-slate-500 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/80 shadow-2xs">
                    {member.badge ?? 'Founder & Partner'}
                  </div>
                </div>

                {/* Name & Role */}
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1">
                  {member.name}
                </h3>
                <div className="text-xs font-bold text-[#6257FF] dark:text-[#818CF8] tracking-wide mb-3">
                  {member.title}
                </div>

                {/* Bio */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                  {member.bio}
                </p>

                {/* Expertise tags */}
                <div className="mt-auto flex flex-wrap gap-1.5">
                  {member.expertise.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-md"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
