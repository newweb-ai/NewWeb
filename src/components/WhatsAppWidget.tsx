import React, { useEffect, useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [userMsg, setUserMsg] = useState("Hi New Web team, I'd like to discuss a project!");

  // Placeholder agency phone number pending confirmed WhatsApp Business number from client
  const agencyPhone = '15550192831';
  const whatsappUrl = `https://wa.me/${agencyPhone}?text=${encodeURIComponent(userMsg)}`;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <>
      {/* Persistent WhatsApp Floating Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close WhatsApp dialog' : 'Open WhatsApp chat options'}
        title="Chat on WhatsApp"
        className="fixed bottom-24 right-6 z-40 w-12 h-12 rounded-full bg-[#15803D] hover:bg-[#166534] text-white flex items-center justify-center shadow-lg shadow-emerald-900/20 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer group"
      >
        <MessageCircle className="w-6 h-6 group-hover:scale-110 transition-transform" aria-hidden="true" />
      </button>

      {/* WhatsApp Dialog */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-dialog-title"
          className="fixed bottom-40 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-80 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="bg-[#075E54] p-4 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <h2 id="whatsapp-dialog-title" className="font-display text-sm font-bold">
                  New Web on WhatsApp
                </h2>
                <div className="text-[11px] text-emerald-100">Direct enquiry chat</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close WhatsApp dialog"
              className="text-white/90 hover:text-white p-1.5 rounded-full cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 bg-[#ECE5DD]/40 dark:bg-slate-950/75 space-y-3">
            <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-xs shadow-2xs text-xs text-slate-800 dark:text-slate-100 leading-relaxed border border-stone-200/50 dark:border-slate-700/80">
              Hello! Start a WhatsApp conversation with our team about your website idea or free demo.
            </div>

            <div>
              <label htmlFor="whatsapp-message-input" className="sr-only">
                WhatsApp message draft
              </label>
              <textarea
                id="whatsapp-message-input"
                rows={2}
                value={userMsg}
                onChange={(e) => setUserMsg(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-[#15803D]"
                placeholder="Type your message..."
              />
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 px-4 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <span>Continue to WhatsApp</span>
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-snug text-center">
              Opens WhatsApp (Meta Platforms) in a new tab under WhatsApp&apos;s privacy terms.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
