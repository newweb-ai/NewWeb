import React from 'react';

/**
 * Lightweight, CSS-only animated soft abstract gradient background.
 * Continuously drifts and organically blends pearl-white, soft lavender,
 * icy-blue, and subtle violet gradient layers in light mode, and transitions
 * smoothly to deep slate, midnight indigo, and muted violet washes in dark mode.
 */
export const AnimatedGradientBackground: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#FCFDFF] dark:bg-slate-950 transition-colors duration-500"
      aria-hidden="true"
    >
      {/* 1. Slowly Shifting Base Canvas */}
      <div className="absolute inset-0 animate-gradient-canvas" />

      {/* Light-mode radial gradient fields */}
      <div className="absolute inset-0 opacity-100 dark:opacity-0 transition-opacity duration-500">
        <div
          className="absolute -top-[18%] -left-[12%] w-[70vw] max-w-[960px] h-[65vh] max-h-[780px] animate-gradient-orb-1 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 45% 45%, rgba(186, 230, 253, 0.44) 0%, rgba(224, 242, 254, 0.24) 42%, rgba(255, 255, 255, 0) 72%)'
          }}
        />
        <div
          className="absolute -top-[10%] -right-[14%] w-[72vw] max-w-[1000px] h-[68vh] max-h-[820px] animate-gradient-orb-2 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 52% 48%, rgba(233, 213, 255, 0.46) 0%, rgba(243, 238, 255, 0.28) 44%, rgba(255, 255, 255, 0) 72%)'
          }}
        />
        <div
          className="absolute top-[28%] left-[22%] w-[64vw] max-w-[880px] h-[62vh] max-h-[740px] animate-gradient-orb-3 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(196, 181, 253, 0.28) 0%, rgba(224, 231, 255, 0.18) 45%, rgba(255, 255, 255, 0) 72%)'
          }}
        />
        <div
          className="absolute -bottom-[16%] left-[8%] w-[76vw] max-w-[1060px] h-[60vh] max-h-[720px] animate-gradient-orb-4 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 48% 52%, rgba(191, 219, 254, 0.36) 0%, rgba(237, 233, 254, 0.22) 45%, rgba(255, 255, 255, 0) 72%)'
          }}
        />
      </div>

      {/* Deep-slate dark-mode radial gradient fields */}
      <div className="absolute inset-0 opacity-0 dark:opacity-100 transition-opacity duration-500">
        <div
          className="absolute -top-[18%] -left-[12%] w-[70vw] max-w-[960px] h-[65vh] max-h-[780px] animate-gradient-orb-1 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 45% 45%, rgba(56, 189, 248, 0.14) 0%, rgba(30, 58, 138, 0.12) 44%, rgba(2, 6, 23, 0) 72%)'
          }}
        />
        <div
          className="absolute -top-[10%] -right-[14%] w-[72vw] max-w-[1000px] h-[68vh] max-h-[820px] animate-gradient-orb-2 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 52% 48%, rgba(98, 87, 255, 0.16) 0%, rgba(88, 28, 135, 0.12) 44%, rgba(2, 6, 23, 0) 72%)'
          }}
        />
        <div
          className="absolute top-[28%] left-[22%] w-[64vw] max-w-[880px] h-[62vh] max-h-[740px] animate-gradient-orb-3 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(168, 85, 247, 0.12) 0%, rgba(49, 46, 129, 0.10) 46%, rgba(2, 6, 23, 0) 72%)'
          }}
        />
        <div
          className="absolute -bottom-[16%] left-[8%] w-[76vw] max-w-[1060px] h-[60vh] max-h-[720px] animate-gradient-orb-4 will-change-transform"
          style={{
            background:
              'radial-gradient(ellipse at 48% 52%, rgba(59, 130, 246, 0.13) 0%, rgba(79, 70, 229, 0.10) 46%, rgba(2, 6, 23, 0) 72%)'
          }}
        />
      </div>
    </div>
  );
};
