import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  X,
  FolderKanban
} from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/content';
import { PortfolioProject } from '../types';

interface PortfolioSectionProps {
  onOpenDemoModal: () => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onOpenDemoModal }) => {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="portfolio" className="py-24 bg-white/30 dark:bg-slate-950/35 relative z-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EAF2FF] dark:bg-indigo-950/70 text-[#6257FF] dark:text-[#818CF8] border border-transparent dark:border-indigo-500/20 text-xs font-bold tracking-wide uppercase mb-3">
            <FolderKanban className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Featured Work</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Our Work
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            A collection of work, ideas and experiences we&apos;ve brought to life.
          </p>
        </div>

        {/* Unified Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group bg-white dark:bg-slate-900/90 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:border-[#6257FF]/40 dark:hover:border-indigo-400/50 shadow-xs hover:shadow-xl hover:shadow-[#6257FF]/8 dark:hover:shadow-black/30 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                {/* Visual Preview Frame */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800" aria-hidden="true">
                  {/* Distinct Visual Mockups for each item */}
                  {project.previewType === 'pan-media' && (
                    <div className="w-full h-full bg-gradient-to-br from-slate-950 via-slate-900 to-[#1e1b4b] p-4 flex flex-col justify-between text-white group-hover:scale-105 transition-transform duration-500">
                      <div className="flex items-center justify-between text-[11px] text-slate-300">
                        <span className="font-bold tracking-wider text-[#A5B4FC]">PAN MEDIA</span>
                        <span className="bg-white/10 px-2 py-0.5 rounded text-[10px]">Client Work</span>
                      </div>
                      <div className="my-auto text-center py-2">
                        <div className="text-xs uppercase tracking-widest text-slate-300 mb-1">Digital Agency</div>
                        <div className="font-display text-lg font-black tracking-tight text-white">PAN MEDIA SOLUTIONS</div>
                        <div className="text-[10px] text-slate-300 mt-1 max-w-[200px] mx-auto line-clamp-1">
                          Web &amp; Broadcast Media Presence
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[9px] text-slate-300">
                        <span>Client Website</span>
                        <span className="text-emerald-300 font-bold">Responsive Web Build</span>
                      </div>
                    </div>
                  )}

                  {project.previewType === 'ecommerce-concept' && (
                    <div className="w-full h-full bg-gradient-to-br from-[#FFFDF9] via-[#FAF6F0] to-[#F3EEFF] p-4 flex flex-col justify-between text-slate-800 group-hover:scale-105 transition-transform duration-500">
                      <div className="flex items-center justify-between text-[10px] text-slate-600">
                        <span className="font-serif italic font-bold">Atelier Maison</span>
                        <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded text-[9px] font-bold">Concept</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 my-auto">
                        <div className="bg-white rounded-lg p-2 shadow-2xs border border-stone-200/50">
                          <div className="w-full h-10 rounded bg-stone-100 mb-1" />
                          <div className="text-[9px] font-bold">Ceramic Vessel</div>
                          <div className="text-[8px] text-stone-600">$78.00</div>
                        </div>
                        <div className="bg-white rounded-lg p-2 shadow-2xs border border-stone-200/50">
                          <div className="w-full h-10 rounded bg-stone-100 mb-1" />
                          <div className="text-[9px] font-bold">Linen Throw</div>
                          <div className="text-[8px] text-stone-600">$120.00</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1 text-[9px] text-slate-600">
                        <span>Storefront Exploration</span>
                        <span className="text-[#6257FF] font-semibold">Internal Concept</span>
                      </div>
                    </div>
                  )}

                  {project.previewType === 'ai-assistant' && (
                    <div className="w-full h-full bg-gradient-to-br from-[#F8FAFF] via-[#F3EEFF] to-[#EAF2FF] p-4 flex flex-col justify-between group-hover:scale-105 transition-transform duration-500">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-bold text-[#6257FF] flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          Assistant Prototype
                        </span>
                        <span className="bg-purple-100 text-purple-900 px-2 py-0.5 rounded text-[9px] font-bold">Prototype</span>
                      </div>
                      <div className="space-y-1.5 my-auto">
                        <div className="bg-white rounded-xl p-2 shadow-2xs text-[9px] text-slate-700 max-w-[80%] border border-slate-100">
                          How can we answer common customer questions?
                        </div>
                        <div className="bg-[#6257FF] text-white rounded-xl p-2 shadow-xs text-[9px] max-w-[85%] ml-auto">
                          Interactive assistant flows can guide visitors and route enquiries.
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-1 text-[9px] text-slate-600">
                        <span>Conversational UI</span>
                        <span className="text-[#6257FF] font-semibold">Interactive Demo</span>
                      </div>
                    </div>
                  )}

                  {/* Project Status Label */}
                  <div className="absolute top-3 left-3 z-10">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border backdrop-blur-md bg-white/95 dark:bg-slate-900/90 shadow-2xs ${project.typeColor}`}
                    >
                      {project.typeBadge}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <div className="mb-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider uppercase border ${project.typeColor}`}
                    >
                      {project.typeBadge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-[#6257FF] dark:group-hover:text-[#818CF8] transition-colors">
                    {project.title}
                  </h3>
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-3">
                    {project.subtitle}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Action Link */}
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.title} (${project.typeBadge})`}
                  className="w-full flex items-center justify-between text-xs font-bold text-[#6257FF] dark:text-[#A5B4FC] pt-3 border-t border-slate-100 dark:border-slate-800 cursor-pointer hover:text-[#4F46E5] dark:hover:text-white transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Modal Preview */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
        >
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Close project preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 mb-3">
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border ${selectedProject.typeColor}`}>
                {selectedProject.typeBadge}
              </span>
              <span aria-hidden="true" className="text-xs font-medium text-slate-400">·</span>
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{selectedProject.subtitle}</span>
            </div>

            <h3
              id="portfolio-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4"
            >
              {selectedProject.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {selectedProject.description}
            </p>

            {selectedProject.typeBadge !== 'CLIENT PROJECT' && (
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 mb-5">
                <strong>Transparency Note:</strong> This showcase is an original internal {selectedProject.typeBadge.toLowerCase()} created by NewWeb to illustrate capabilities and design direction, not a completed client engagement.
              </p>
            )}

            <div className="p-4 rounded-2xl bg-[#F8FAFF] dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 mb-6">
              <div className="text-xs font-bold text-[#6257FF] dark:text-[#A5B4FC] uppercase tracking-wider mb-1">
                Scope &amp; Focus
              </div>
              <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
                {selectedProject.metricsOrHighlight}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-3">
                Technologies &amp; Architecture
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setSelectedProject(null);
                  onOpenDemoModal();
                }}
                className="flex-1 py-3 px-5 rounded-xl text-sm font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] shadow-md shadow-[#6257FF]/20 text-center transition-all cursor-pointer"
              >
                Discuss a Similar Project
              </button>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="py-3 px-5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
