import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, ArrowRight } from 'lucide-react';

interface AiAssistantWidgetProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenDemoModal: () => void;
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  action?: 'book-demo' | 'whatsapp' | 'explore-services';
}

export const AiAssistantWidget: React.FC<AiAssistantWidgetProps> = ({
  isOpen,
  onToggle,
  onOpenDemoModal,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: "Hi there! Welcome to New Web. Looking to build a website, launch an online store, or explore AI solutions? Ask a quick question below or request a free website demo.",
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onToggle();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  const quickActions = [
    { label: 'Free Website Demo', prompt: 'How does your free website demo work?' },
    { label: 'Website Pricing', prompt: 'How does project pricing work?' },
    { label: 'Website Ownership', prompt: 'Do I own my website and files?' },
    { label: 'AI Chatbots', prompt: 'How do your AI Chatbots work for businesses?' },
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = '';
      let action: Message['action'] = undefined;
      const lower = text.toLowerCase();

      if (lower.includes('demo') || lower.includes('book') || lower.includes('consultation')) {
        botResponse =
          'We discuss your requirements first, then create an initial website demo for free and walk you through it online. You pay only if you love what you see and decide to proceed.';
        action = 'book-demo';
      } else if (lower.includes('own') || lower.includes('backup') || lower.includes('maintenance') || lower.includes('hostage')) {
        botResponse =
          'You always own your website. Launch includes one month of free maintenance, and ongoing maintenance after that is optional. If you decide not to continue, we provide a complete backup of your website and files.';
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('budget') || lower.includes('rate')) {
        botResponse =
          'Every project is quoted clearly based on your scope, features, and goals after we understand your requirements. Would you like to share your idea through our free demo enquiry form?';
        action = 'book-demo';
      } else if (lower.includes('chatbot') || lower.includes('ai') || lower.includes('bot')) {
        botResponse =
          'We build practical AI assistants tailored to your FAQs and customer enquiry workflows, including appointment routing and lead qualification.';
      } else if (lower.includes('team') || lower.includes('who') || lower.includes('founder')) {
        botResponse =
          'New Web is led by Simran Bhargava (Product Visionary), Ankit Singh (Digital Architect), and Ashu Sharma (AI Innovator).';
      } else {
        botResponse =
          'Thanks for reaching out! We build websites, online stores, AI chatbots, SEO, and business support services. Would you like to request a free consultation and website demo?';
        action = 'book-demo';
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: botResponse,
          action,
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  return (
    <>
      {/* Persistent Floating Assistant Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Assistant' : 'Open Assistant'}
        className="hidden fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-tr from-[#6257FF] to-[#A855F7] text-white items-center justify-center shadow-xl shadow-[#6257FF]/35 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer group"
      >
        <Bot className="w-6 h-6 group-hover:rotate-6 transition-transform" aria-hidden="true" />
      </button>

      {/* Floating Chat Dialog */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ai-assistant-title"
          className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col max-h-[540px] animate-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-[#6257FF] to-[#A855F7] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <div>
                <h2 id="ai-assistant-title" className="font-display text-sm font-bold leading-tight">
                  New Web Assistant
                </h2>
                <div className="text-[11px] text-white/90">
                  Interactive FAQ helper
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-label="Close assistant dialog"
              className="p-1.5 rounded-full text-white/90 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Privacy Notice */}
          <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950 border-b border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
            Runs locally in your browser · Please avoid entering sensitive personal or payment info.
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F8FAFF] dark:bg-slate-950/70" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-[#EAF2FF] dark:bg-indigo-950/80 text-[#6257FF] dark:text-[#818CF8] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                    <Bot className="w-4 h-4" aria-hidden="true" />
                  </div>
                )}

                <div
                  className={`rounded-2xl p-3 text-xs sm:text-sm leading-relaxed max-w-[85%] ${
                    msg.sender === 'user'
                      ? 'bg-[#6257FF] text-white rounded-br-xs shadow-xs'
                      : 'bg-white dark:bg-slate-800/95 text-slate-800 dark:text-slate-100 rounded-bl-xs border border-slate-200/80 dark:border-slate-700/80 shadow-xs'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.action === 'book-demo' && (
                    <button
                      type="button"
                      onClick={() => {
                        onToggle();
                        onOpenDemoModal();
                      }}
                      className="mt-2.5 w-full py-2 px-3 rounded-lg bg-[#6257FF] hover:bg-[#5246ea] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <span>Book Your Free Demo</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="text-xs text-slate-600 dark:text-slate-400 pl-9">
                Typing reply...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Action Suggestion Chips */}
          <div className="p-2.5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickActions.map((action, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSend(action.prompt)}
                className="px-2.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#F3EEFF] dark:hover:bg-indigo-950/80 text-slate-700 dark:text-slate-200 hover:text-[#6257FF] dark:hover:text-[#A5B4FC] text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0"
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <label htmlFor="ai-assistant-input" className="sr-only">
              Ask a question about NewWeb services
            </label>
            <input
              id="ai-assistant-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend();
              }}
              placeholder="Ask about websites, e-commerce, or AI..."
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-xs sm:text-sm focus:outline-none focus:border-[#6257FF] dark:focus:border-[#818CF8]"
            />
            <button
              type="button"
              onClick={() => handleSend()}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-[#6257FF] hover:bg-[#5246ea] text-white flex items-center justify-center shrink-0 cursor-pointer shadow-xs transition-colors"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
