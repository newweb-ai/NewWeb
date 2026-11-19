import React, { useState } from 'react';
import {
  Unlock,
  FolderArchive,
  KeyRound,
  Users,
  Sparkles,
  Check,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

type OwnershipPathId = 'self' | 'team' | 'stay';

interface OwnershipPathOption {
  id: OwnershipPathId;
  label: string;
  title: string;
  description: string;
  badge: string;
}

const OWNERSHIP_PATHS: OwnershipPathOption[] = [
  {
    id: 'self',
    label: 'Manage Yourself',
    title: 'Take full control anytime',
    description:
      'Receive a complete backup of your website and its files so you can run and update everything independently.',
    badge: 'Complete Backup Included',
  },
  {
    id: 'team',
    label: 'Move to Another Team',
    title: 'Switch smoothly with zero friction',
    description:
      'Prefer to work with another developer or agency later? We hand over your complete website backup and files cleanly.',
    badge: 'Easy Handover',
  },
  {
    id: 'stay',
    label: 'Optional Maintenance',
    title: 'Stay only if it helps you',
    description:
      'Continue with our maintenance only when you want our support — never out of obligation or lock-in.',
    badge: '100% Your Choice',
  },
];

export const OwnershipSection: React.FC = () => {
  const [selectedPath, setSelectedPath] = useState<OwnershipPathId>('self');
  const activeOption =
    OWNERSHIP_PATHS.find((item) => item.id === selectedPath) || OWNERSHIP_PATHS[0];

  return (
    <section
      id="ownership"
      aria-labelledby="ownership-heading"
      className="py-24 sm:py-28 bg-transparent relative z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Outer Pearl / Lavender / Icy-Blue Showcase Surface */}
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#FFFFFF]/95 via-[#F3EEFF]/65 to-[#EAF2FF]/85 dark:from-slate-900/95 dark:via-indigo-950/50 dark:to-slate-900/95 border border-slate-200/80 dark:border-slate-800 shadow-xl shadow-[#6257FF]/8 dark:shadow-black/35 p-6 sm:p-10 lg:p-14 xl:p-16 overflow-hidden">
          {/* Soft ambient backdrop glow (purely decorative, subtle, pointer-events-none) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full bg-[#6257FF]/10 dark:bg-[#818CF8]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-24 w-80 h-80 rounded-full bg-[#A855F7]/10 dark:bg-[#C084FC]/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Core USP Messaging */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 dark:bg-indigo-950/75 text-[#6257FF] dark:text-[#A5B4FC] border border-[#6257FF]/20 dark:border-indigo-500/30 text-xs font-bold tracking-wide uppercase mb-5 shadow-xs">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Our Ownership Promise</span>
              </div>

              <h2
                id="ownership-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.08] uppercase text-balance mb-6"
              >
                YOUR WEBSITE.{' '}
                <span className="block sm:inline">YOUR BUSINESS.</span>{' '}
                <span className="gradient-text-electric block sm:inline">
                  YOUR CHOICE.
                </span>
              </h2>

              {/* Emphasized Main Statement */}
              <div className="rounded-2xl bg-gradient-to-r from-[#6257FF]/10 via-[#A855F7]/10 to-[#EAF2FF]/70 dark:from-[#6257FF]/20 dark:via-[#A855F7]/15 dark:to-slate-800/70 border border-[#6257FF]/25 dark:border-[#818CF8]/35 px-5 py-4 sm:px-6 sm:py-5 mb-6 shadow-xs">
                <p className="font-display text-lg sm:text-xl lg:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
                  We build your website.{' '}
                  <span className="gradient-text-electric">
                    We don&apos;t hold it hostage.
                  </span>
                </p>
              </div>

              {/* Supporting Copy */}
              <div className="space-y-4 text-slate-600 dark:text-slate-300 text-base sm:text-[17px] leading-relaxed max-w-2xl mb-7">
                <p>
                  Some agencies make it difficult for clients to leave or manage their websites independently. We believe it should always be your choice.
                </p>
                <p>
                  If you decide not to continue with our maintenance services, we&apos;ll provide a complete backup of your website and its files, so you can manage it yourself or move to another team.
                </p>
              </div>

              {/* Closing Reassurance */}
              <div className="inline-flex items-start sm:items-center gap-3 rounded-2xl bg-white/85 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-700/80 px-5 py-3.5 shadow-sm">
                <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200/70 dark:border-emerald-700/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 sm:mt-0">
                  <Check className="w-4 h-4" />
                </div>
                <p className="font-display text-sm sm:text-base font-extrabold text-slate-900 dark:text-white tracking-tight">
                  No forced maintenance. No strings attached. You stay in control.
                </p>
              </div>
            </div>

            {/* Right Column: Custom Ownership & Smooth Handover Illustration */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-white dark:border-slate-800 shadow-xl shadow-[#6257FF]/10 dark:shadow-black/40 p-5 sm:p-7">
                {/* Visual Top Header */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6257FF] to-[#A855F7] text-white flex items-center justify-center shadow-md shadow-[#6257FF]/25">
                      <Unlock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                        Unlocked Client Ownership
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Complete website &amp; files always belong to you
                      </div>
                    </div>
                  </div>
                </div>

                {/* Custom SVG / Floating Package Handover Illustration */}
                <div className="relative rounded-2xl bg-gradient-to-b from-[#F8FAFF] to-[#F3EEFF]/70 dark:from-slate-950/80 dark:to-indigo-950/35 border border-slate-200/70 dark:border-slate-800 p-5 mb-5 overflow-hidden">
                  {/* Subtle geometric grid backdrop inside illustration */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 150"
                    className="w-full h-36 sm:h-40 select-none"
                  >
                    <defs>
                      <linearGradient id="handoverLine" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6257FF" stopOpacity="0.25" />
                        <stop offset="50%" stopColor="#A855F7" stopOpacity="0.75" />
                        <stop offset="100%" stopColor="#6257FF" stopOpacity="0.9" />
                      </linearGradient>
                      <linearGradient id="packageCardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6257FF" />
                        <stop offset="100%" stopColor="#A855F7" />
                      </linearGradient>
                    </defs>

                    {/* Soft background orbit rings */}
                    <circle
                      cx="180"
                      cy="75"
                      r="62"
                      fill="none"
                      stroke="currentColor"
                      className="text-indigo-200/50 dark:text-indigo-500/15"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="180"
                      cy="75"
                      r="44"
                      fill="none"
                      stroke="currentColor"
                      className="text-purple-200/60 dark:text-purple-500/20"
                      strokeWidth="1"
                    />

                    {/* Connecting Flow Path: Your Website -> Complete Backup -> Your Choice */}
                    <path
                      d="M 78 75 C 122 75, 130 75, 180 75 C 230 75, 238 75, 282 75"
                      fill="none"
                      stroke="url(#handoverLine)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Left Node: Your Website */}
                    <g transform="translate(24, 43)">
                      <rect
                        width="64"
                        height="64"
                        rx="16"
                        className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="12"
                        y="15"
                        width="40"
                        height="26"
                        rx="5"
                        className="fill-[#EAF2FF] dark:fill-indigo-950/90 stroke-[#6257FF]/40 dark:stroke-[#818CF8]/40"
                        strokeWidth="1.2"
                      />
                      <circle cx="18" cy="21" r="1.8" fill="#6257FF" />
                      <circle cx="23.5" cy="21" r="1.8" fill="#A855F7" />
                      <rect x="17" y="27" width="22" height="3" rx="1.5" fill="#6257FF" opacity="0.6" />
                      <rect x="17" y="33" width="14" height="3" rx="1.5" fill="#A855F7" opacity="0.5" />
                      <text
                        x="32"
                        y="55"
                        textAnchor="middle"
                        className="fill-slate-600 dark:fill-slate-300 text-[8.5px] font-bold"
                      >
                        YOUR SITE
                      </text>
                    </g>

                    {/* Center Node: Complete Backup & Files (gentle float) */}
                    <g className="animate-float-gentle" style={{ transformOrigin: '180px 75px' }}>
                      <rect
                        x="144"
                        y="39"
                        width="72"
                        height="72"
                        rx="20"
                        fill="url(#packageCardGrad)"
                      />
                      <rect
                        x="162"
                        y="54"
                        width="36"
                        height="26"
                        rx="6"
                        fill="rgba(255,255,255,0.2)"
                        stroke="rgba(255,255,255,0.75)"
                        strokeWidth="1.4"
                      />
                      <path
                        d="M 162 61 L 175 61 L 178 57 L 198 57"
                        fill="none"
                        stroke="rgba(255,255,255,0.85)"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 175 68 L 179 72 L 186 65"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text
                        x="180"
                        y="98"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        className="text-[8.5px] font-extrabold tracking-wide"
                      >
                        FULL BACKUP
                      </text>
                    </g>

                    {/* Right Node: Your Choice */}
                    <g transform="translate(272, 43)">
                      <rect
                        width="64"
                        height="64"
                        rx="16"
                        className="fill-white dark:fill-slate-900 stroke-emerald-300/80 dark:stroke-emerald-600/50"
                        strokeWidth="1.5"
                      />
                      <circle
                        cx="32"
                        cy="28"
                        r="13"
                        className="fill-emerald-50 dark:fill-emerald-950/80"
                      />
                      <path
                        d="M 27 28.5 L 30.5 32 L 37.5 24.5"
                        fill="none"
                        className="stroke-emerald-600 dark:stroke-emerald-400"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <text
                        x="32"
                        y="55"
                        textAnchor="middle"
                        className="fill-emerald-700 dark:fill-emerald-400 text-[8.5px] font-bold"
                      >
                        YOUR CHOICE
                      </text>
                    </g>
                  </svg>

                  {/* Caption Bar inside Illustration */}
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300 px-1">
                    <span className="inline-flex items-center gap-1.5">
                      <FolderArchive className="w-3.5 h-3.5 text-[#6257FF] dark:text-[#818CF8]" />
                      <span>Website &amp; Files Backup</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <ArrowRight className="w-3.5 h-3.5" />
                      <span>Clean Handover</span>
                    </span>
                  </div>
                </div>

                {/* Interactive Freedom Selector */}
                <div
                  role="tablist"
                  aria-label="Choose how you want to manage your website"
                  className="grid grid-cols-3 gap-2 mb-4"
                >
                  {OWNERSHIP_PATHS.map((option) => {
                    const isActive = option.id === selectedPath;
                    const Icon =
                      option.id === 'self'
                        ? KeyRound
                        : option.id === 'team'
                          ? Users
                          : Sparkles;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedPath(option.id)}
                        className={`cursor-pointer rounded-xl px-2.5 py-2.5 text-center border transition-all duration-200 flex flex-col items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6257FF] ${
                          isActive
                            ? 'bg-[#F3EEFF] dark:bg-indigo-950/80 border-[#6257FF]/45 dark:border-[#818CF8]/50 text-[#6257FF] dark:text-[#C7D2FE] shadow-xs'
                            : 'bg-slate-50/80 dark:bg-slate-800/60 border-slate-200/70 dark:border-slate-700/70 text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="text-[11px] font-bold leading-tight">
                          {option.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Choice Detail Box */}
                <div
                  role="tabpanel"
                  className="rounded-2xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/70 dark:border-slate-800 p-4 transition-all duration-200"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {activeOption.title}
                    </h3>
                    <span className="text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-[#EAF2FF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#A5B4FC] border border-[#6257FF]/15 dark:border-indigo-500/30 shrink-0">
                      {activeOption.badge}
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeOption.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
