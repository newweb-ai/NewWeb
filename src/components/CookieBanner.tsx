import React, { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { LegalPageSlug } from '../data/legalContent';
import {
  CONSENT_POLICY_VERSION,
  getStoredConsent,
  saveConsentPreferences,
  StoredConsentRecord,
} from '../utils/consent';

interface CookieBannerProps {
  isPreferencesOpen: boolean;
  onOpenPreferences: () => void;
  onClosePreferences: () => void;
  onNavigateLegal: (slug: LegalPageSlug) => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  isPreferencesOpen,
  onOpenPreferences,
  onClosePreferences,
  onNavigateLegal,
}) => {
  const [consentRecord, setConsentRecord] = useState<StoredConsentRecord | null>(() =>
    getStoredConsent()
  );
  const [analyticsEnabled, setAnalyticsEnabled] = useState<boolean>(
    () => getStoredConsent()?.categories.analytics ?? false
  );
  const [marketingEnabled, setMarketingEnabled] = useState<boolean>(
    () => getStoredConsent()?.categories.marketing ?? false
  );

  // Sync toggles whenever preferences modal opens
  useEffect(() => {
    if (isPreferencesOpen) {
      const current = getStoredConsent();
      setAnalyticsEnabled(current?.categories.analytics ?? false);
      setMarketingEnabled(current?.categories.marketing ?? false);
    }
  }, [isPreferencesOpen]);

  // Allow Escape key to close the Customise dialog
  useEffect(() => {
    if (!isPreferencesOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClosePreferences();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPreferencesOpen, onClosePreferences]);

  const handleAcceptAll = () => {
    const saved = saveConsentPreferences(
      { analytics: true, marketing: true },
      'accepted_all'
    );
    setConsentRecord(saved);
    setAnalyticsEnabled(true);
    setMarketingEnabled(true);
    onClosePreferences();
  };

  const handleRejectNonEssential = () => {
    const saved = saveConsentPreferences(
      { analytics: false, marketing: false },
      'rejected_non_essential'
    );
    setConsentRecord(saved);
    setAnalyticsEnabled(false);
    setMarketingEnabled(false);
    onClosePreferences();
  };

  const handleSaveCustom = () => {
    const saved = saveConsentPreferences(
      { analytics: analyticsEnabled, marketing: marketingEnabled },
      'custom'
    );
    setConsentRecord(saved);
    onClosePreferences();
  };

  const showBanner = consentRecord === null && !isPreferencesOpen;

  return (
    <>
      {/* Initial Unobtrusive Bottom Cookie Banner */}
      {showBanner && (
        <aside
          aria-label="Cookie and privacy preferences"
          className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-lg z-40 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200 dark:border-slate-700 shadow-2xl shadow-slate-900/15 dark:shadow-black/50 p-5"
        >
          <div className="flex items-start gap-3 mb-3.5">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#A5B4FC] flex items-center justify-center shrink-0 mt-0.5">
              <Cookie className="w-4.5 h-4.5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-sm font-bold text-slate-900 dark:text-white mb-1">
                Cookie &amp; Privacy Preferences
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                We use strictly necessary browser storage for your theme and consent choice. No optional analytics or advertising cookies run without your consent. Read our{' '}
                <button
                  type="button"
                  onClick={() => onNavigateLegal('cookie-policy')}
                  className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline underline-offset-2 hover:text-[#4F46E5] cursor-pointer"
                >
                  Cookie Policy
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => onNavigateLegal('privacy-policy')}
                  className="font-semibold text-[#6257FF] dark:text-[#A5B4FC] underline underline-offset-2 hover:text-[#4F46E5] cursor-pointer"
                >
                  Privacy Policy
                </button>
                .
              </p>
            </div>
          </div>

          {/* Equally accessible Accept All, Reject Non-Essential & Customise actions */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] border border-[#6257FF] transition-colors cursor-pointer text-center"
            >
              ACCEPT ALL
            </button>
            <button
              type="button"
              onClick={handleRejectNonEssential}
              className="py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 transition-colors cursor-pointer text-center"
            >
              REJECT NON-ESSENTIAL
            </button>
            <button
              type="button"
              onClick={onOpenPreferences}
              className="py-2.5 px-3 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-600 transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CUSTOMISE</span>
            </button>
          </div>
        </aside>
      )}

      {/* Granular Customise Preferences Modal */}
      {isPreferencesOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 dark:bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-preferences-title"
        >
          <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#EAF2FF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#A5B4FC] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <h2
                    id="cookie-preferences-title"
                    className="font-display text-base font-bold text-slate-900 dark:text-white"
                  >
                    Customise Cookie Preferences
                  </h2>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400">
                    Policy version {CONSENT_POLICY_VERSION}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClosePreferences}
                aria-label="Close cookie preferences"
                className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Choose which categories of browser storage or optional cookies you allow. Optional categories start turned off by default, and you can change or withdraw your choice anytime via <strong>Cookie Settings</strong> in the footer.
              </p>

              {/* Category 1: Strictly Necessary */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4">
                <div className="flex items-center justify-between gap-4 mb-1.5">
                  <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                    Strictly Necessary Storage
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
                    Always Active
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Used only to remember your Light/Dark theme preference (<code>newweb-theme</code>) and store your consent selection (<code>newweb-cookie-consent</code>).
                </p>
              </div>

              {/* Category 2: Analytics & Performance */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <div className="flex items-center justify-between gap-4 mb-1.5">
                  <label
                    htmlFor="consent-toggle-analytics"
                    className="font-display text-sm font-bold text-slate-900 dark:text-white cursor-pointer"
                  >
                    Analytics &amp; Performance Cookies
                  </label>
                  <input
                    id="consent-toggle-analytics"
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                    className="w-5 h-5 accent-[#6257FF] rounded cursor-pointer"
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Helps measure anonymised page engagement when enabled. Currently, no third-party analytics script is active on this website; keeping this off ensures any future analytics remains blocked until permitted.
                </p>
              </div>

              {/* Category 3: Marketing & Advertising */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4">
                <div className="flex items-center justify-between gap-4 mb-1.5">
                  <label
                    htmlFor="consent-toggle-marketing"
                    className="font-display text-sm font-bold text-slate-900 dark:text-white cursor-pointer"
                  >
                    Marketing &amp; Advertising Cookies
                  </label>
                  <input
                    id="consent-toggle-marketing"
                    type="checkbox"
                    checked={marketingEnabled}
                    onChange={(e) => setMarketingEnabled(e.target.checked)}
                    className="w-5 h-5 accent-[#6257FF] rounded cursor-pointer"
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Used for ad attribution or remarketing if advertising pixels are added in the future. Currently, no marketing pixels or third-party ad cookies are active on NewWeb.
                </p>
              </div>

              {consentRecord && (
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Last saved choice: <strong className="text-slate-800 dark:text-slate-200">{consentRecord.status.replace(/_/g, ' ')}</strong> on{' '}
                  {new Date(consentRecord.timestamp).toLocaleString()} (v{consentRecord.version}).
                </p>
              )}
            </div>

            <div className="px-6 py-4 bg-slate-50/80 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="py-2.5 px-3 rounded-xl text-xs font-bold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-600 transition-colors cursor-pointer"
              >
                REJECT NON-ESSENTIAL
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="py-2.5 px-3 rounded-xl text-xs font-bold text-[#6257FF] dark:text-[#A5B4FC] bg-[#EAF2FF] dark:bg-indigo-950/75 hover:bg-[#dce8ff] dark:hover:bg-indigo-950 border border-[#6257FF]/30 dark:border-indigo-500/35 transition-colors cursor-pointer"
              >
                SAVE PREFERENCES
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] border border-[#6257FF] transition-colors cursor-pointer"
              >
                ACCEPT ALL
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
