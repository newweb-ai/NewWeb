import React, { useState } from 'react';
import {
  Layout,
  ShoppingCart,
  Bot,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Eye,
  Send,
  Smartphone,
  Monitor,
  Tablet,
  Check,
  Zap,
  Globe,
  Layers,
  Search,
  ExternalLink
} from 'lucide-react';

interface FuturisticServicesExperienceProps {
  onOpenDemoModal: () => void;
  activeChapterIndex?: number;
  onChapterChange?: (index: number) => void;
}

export const FuturisticServicesExperience: React.FC<FuturisticServicesExperienceProps> = ({
  onOpenDemoModal,
  activeChapterIndex = 0,
  onChapterChange
}) => {
  const [internalChapter, setInternalChapter] = useState(activeChapterIndex);
  const [responsiveDevice, setResponsiveDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [demoChatInput, setDemoChatInput] = useState('');
  const [demoChatMessages, setDemoChatMessages] = useState<{ sender: 'user' | 'bot'; text: string }[]>([
    { sender: 'bot', text: 'Hello! I am your NewWeb AI Brand Concierge. How can I accelerate your business growth today?' }
  ]);

  const activeChapter = activeChapterIndex !== undefined ? activeChapterIndex : internalChapter;

  const handleSelectChapter = (index: number) => {
    setInternalChapter(index);
    if (onChapterChange) {
      onChapterChange(index);
    }
  };

  // Four Exact Service Chapters in Required Order
  const chapters = [
    {
      id: 'website-design',
      index: '01',
      title: 'Website Design & Development',
      badge: 'Modern & Scalable',
      tagline: 'High-Performance Websites Engineered to Engage and Convert',
      desc: 'We architect bespoke digital experiences with sub-second load times, fluid micro-interactions, responsive mobile precision, and high-converting typography.',
      icon: Layout,
      color: '#38BDF8',
      deliverables: [
        'Bespoke Figma UI/UX architecture & interactive prototypes',
        'High-performance React & Vite frontends with instant load',
        'Sub-second Core Web Vitals & accessibility audits (100/100)',
        'Custom interactive animations, micro-interactions & CMS setup'
      ]
    },
    {
      id: 'ecommerce',
      index: '02',
      title: 'E-commerce Development',
      badge: 'Stores That Scale',
      tagline: 'High-Converting Checkout & Merchandising Journeys',
      desc: 'Powerful digital storefronts engineered with seamless payment gateway integrations, frictionless cart mechanics, multi-currency support, and inventory synchronization.',
      icon: ShoppingCart,
      color: '#6257FF',
      deliverables: [
        'Frictionless checkout & instant sliding cart mechanics',
        'Global localized payment gateways (Stripe, Apple Pay, Google Pay)',
        'Modular catalog merchandising & real-time variant filtering',
        'Automated fulfillment hooks & CRM synchronization'
      ]
    },
    {
      id: 'ai-chatbots',
      index: '03',
      title: 'AI Chatbots',
      badge: 'Autonomous AI',
      tagline: 'Intelligent Conversational Agents Grounded in Your Brand',
      desc: 'Bespoke conversational AI agents trained on your business documents, FAQs, and product catalog to qualify leads, provide 24/7 client support, and automate conversions.',
      icon: Bot,
      color: '#A855F7',
      deliverables: [
        'Custom domain training on your documentation & catalog',
        'Multi-channel deployment across Web & WhatsApp widgets',
        'Automated lead qualification & real-time CRM handoff',
        'Continuous analytics & guardrailed tone-of-voice'
      ]
    },
    {
      id: 'ai-seo',
      index: '04',
      title: 'AI SEO',
      badge: 'Visibility Engine',
      tagline: 'Dominating Search Engines & Generative AI Discovery',
      desc: 'Future-proof search engine optimization augmented with AI. We optimize technical crawlability, structured schema.org data, and generative search visibility.',
      icon: BarChart3,
      color: '#6257FF',
      deliverables: [
        'Comprehensive technical site speed & crawl architecture audit',
        'Rich schema.org structured data & AI rich snippets',
        'Semantic keyword clustering & content gap roadmap',
        'Generative Engine Optimization (GEO) strategy for AI search'
      ]
    }
  ];

  const current = chapters[activeChapter] || chapters[0];

  const handleSendChat = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!demoChatInput.trim()) return;

    const userText = demoChatInput;
    setDemoChatMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setDemoChatInput('');

    setTimeout(() => {
      setDemoChatMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: `Great question regarding "${userText}"! NewWeb conversational AI agents seamlessly integrate with your CRM and WhatsApp to qualify leads in real-time.`
        }
      ]);
    }, 450);
  };

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md text-[#6257FF] border border-indigo-100 text-xs font-bold tracking-wider uppercase mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Futuristic 4-Chapter Service Suite</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-3">
            Turning Ideas Into <span className="gradient-text-electric">Digital Experiences</span>
          </h2>

          <p className="text-slate-600 text-base sm:text-lg">
            Explore New Web's four interconnected core services evolving across our 3D environment.
          </p>

          {/* Chapter Selector Stepper */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200/90 shadow-sm max-w-2xl mx-auto">
            {chapters.map((ch, idx) => {
              const isActive = activeChapter === idx;
              const Icon = ch.icon;
              return (
                <button
                  key={ch.id}
                  onClick={() => handleSelectChapter(idx)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#6257FF] text-white shadow-md shadow-[#6257FF]/25 scale-102'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{ch.index}. {ch.title.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dimensional Service Interface Panel */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/85 backdrop-blur-xl rounded-3xl p-6 sm:p-9 lg:p-11 border border-white/90 shadow-2xl shadow-indigo-950/5 relative overflow-hidden transition-all duration-300">
            
            {/* Background Ambient Radial Accent */}
            <div
              className="absolute -top-20 -right-20 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none transition-colors duration-500"
              style={{ backgroundColor: current.color }}
            />

            {/* Chapter Stepper & Status Badge */}
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-black text-[#6257FF] tracking-wider">
                  SERVICE CHAPTER {current.index} OF 04
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  {current.badge}
                </span>
              </div>

              <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                <span>3D Stage Synced</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
            </div>

            {/* Title & Tagline */}
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
              {current.title}
            </h3>
            <p className="text-sm sm:text-base font-semibold text-[#6257FF] mb-4">
              {current.tagline}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {current.desc}
            </p>

            {/* Dimensional Live Prototype Sandbox */}
            <div className="mb-6 rounded-2xl bg-[#F8FAFF] border border-slate-200/80 p-4 sm:p-5">
              
              {/* 1. Website Design & Development Preview */}
              {current.id === 'website-design' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/70 text-xs font-bold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <Layout className="w-4 h-4 text-[#38BDF8]" />
                      Multi-Device Responsive Canvas
                    </span>
                    <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200 shadow-2xs">
                      <button
                        onClick={() => setResponsiveDevice('desktop')}
                        className={`p-1 rounded cursor-pointer ${responsiveDevice === 'desktop' ? 'bg-[#6257FF] text-white' : 'text-slate-500'}`}
                        title="Desktop View"
                      >
                        <Monitor className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setResponsiveDevice('tablet')}
                        className={`p-1 rounded cursor-pointer ${responsiveDevice === 'tablet' ? 'bg-[#6257FF] text-white' : 'text-slate-500'}`}
                        title="Tablet View"
                      >
                        <Tablet className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setResponsiveDevice('mobile')}
                        className={`p-1 rounded cursor-pointer ${responsiveDevice === 'mobile' ? 'bg-[#6257FF] text-white' : 'text-slate-500'}`}
                        title="Mobile View"
                      >
                        <Smartphone className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-2xs">
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-bold text-slate-800">
                        {responsiveDevice === 'desktop' ? 'Desktop Grid Layout (1440px)' : responsiveDevice === 'tablet' ? 'Adaptive Touch Layout (768px)' : 'Mobile Screen PWA (390px)'}
                      </span>
                      <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-bold">
                        Core Web Vitals: 100/100
                      </span>
                    </div>
                    <div className="h-16 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-dashed border-indigo-200 flex items-center justify-center text-xs font-semibold text-slate-600">
                      {responsiveDevice === 'desktop' ? '✨ Full Hero Banner + Grid System' : responsiveDevice === 'tablet' ? '📱 Adaptive Touch Layout + Collapsible Navigation' : '⚡ Lightning-Fast Mobile Experience'}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. E-Commerce Development Preview */}
              {current.id === 'ecommerce' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/70 text-xs font-bold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <ShoppingCart className="w-4 h-4 text-[#6257FF]" />
                      High-Converting Storefront Pipeline
                    </span>
                    <span className="text-[10px] text-purple-700 bg-purple-50 px-2 py-0.5 rounded font-bold">
                      Stripe &amp; Multi-Currency
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                      <div className="text-[10px] text-slate-400 font-medium">Cart Abandonment</div>
                      <div className="text-base font-bold text-emerald-600 mt-0.5">-42% Drop</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                      <div className="text-[10px] text-slate-400 font-medium">Checkout Speed</div>
                      <div className="text-base font-bold text-[#6257FF] mt-0.5">&lt; 3 Seconds</div>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. AI Chatbots Preview */}
              {current.id === 'ai-chatbots' && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/70 text-xs font-bold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <Bot className="w-4 h-4 text-[#A855F7]" />
                      Conversational Brand Concierge
                    </span>
                    <span className="text-[10px] text-emerald-600 font-mono font-bold">● 24/7 Live</span>
                  </div>
                  <div className="max-h-28 overflow-y-auto space-y-1.5 text-xs">
                    {demoChatMessages.map((m, i) => (
                      <div
                        key={i}
                        className={`p-2 rounded-xl text-xs max-w-[85%] ${
                          m.sender === 'bot'
                            ? 'bg-white border border-slate-200/80 text-slate-700 shadow-2xs'
                            : 'bg-[#6257FF] text-white ml-auto'
                        }`}
                      >
                        {m.text}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSendChat} className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={demoChatInput}
                      onChange={(e) => setDemoChatInput(e.target.value)}
                      placeholder="Ask: How do you train on our business data?"
                      className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#6257FF]"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-xl bg-[#6257FF] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#5246ea] cursor-pointer shadow-xs"
                    >
                      <Send className="w-3 h-3" />
                    </button>
                  </form>
                </div>
              )}

              {/* 4. AI SEO Preview */}
              {current.id === 'ai-seo' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/70 text-xs font-bold text-slate-700">
                    <span className="flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-[#6257FF]" />
                      Generative &amp; Organic Ranking Authority
                    </span>
                    <span className="text-[10px] text-[#6257FF] bg-blue-50 px-2 py-0.5 rounded font-bold">
                      AI Search Ready (GEO)
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                      <div className="text-[10px] text-slate-400">Search Engine Indexing</div>
                      <div className="font-bold text-slate-800 text-sm mt-0.5">Schema.org Rich Data</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white border border-slate-200/70 shadow-2xs">
                      <div className="text-[10px] text-slate-400">AI Citation Graph</div>
                      <div className="font-bold text-[#6257FF] text-sm mt-0.5">Top 3 Placement</div>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Scope & Included Deliverables */}
            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                Included Deliverables
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {current.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <button
                onClick={onOpenDemoModal}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#6257FF] hover:bg-[#5246ea] active:scale-[0.98] shadow-md shadow-[#6257FF]/20 transition-all cursor-pointer"
              >
                <span>Inquire About This Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {/* Progress to next chapter */}
              {activeChapter < chapters.length - 1 ? (
                <button
                  onClick={() => handleSelectChapter(activeChapter + 1)}
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[#6257FF] hover:text-[#5246ea] cursor-pointer"
                >
                  <span>Proceed to Chapter {chapters[activeChapter + 1].index}: {chapters[activeChapter + 1].title.split(' ')[0]}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <a
                  href="#process"
                  className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 cursor-pointer"
                >
                  <span>All 4 Services Explored · Proceed to How We Work</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

          </div>
        </div>

        {/* Transition Bridge: Intentional Cinematic Softening into Regular Sections */}
        <div className="mt-20 pt-10 border-t border-slate-200/80 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 text-slate-600 text-xs font-semibold mb-3 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>4-Chapter Immersion Complete</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            Ready to bring your vision to life?
          </h3>
          <p className="text-sm text-slate-500 max-w-lg mb-6">
            The 3D environment gradually settles as we transition into our collaborative four-step process.
          </p>
          <a
            href="#process"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-slate-700 bg-white border border-slate-200 shadow-xs hover:border-[#6257FF] hover:text-[#6257FF] transition-all cursor-pointer"
          >
            <span>Explore How We Work (Discover, Design, Build, Launch)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
