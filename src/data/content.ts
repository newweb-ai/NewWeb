import { ServiceItem, ProcessStep, TeamMember, PortfolioProject, FaqItem } from '../types';
import simranImg from '../assets/images/Simran.jpeg';
import ankitImg from '../assets/images/Ankit.jpeg';
import garvitaImg from '../assets/images/Garvita.jpeg';
import sakshiImg from '../assets/images/Sakshi.jpeg';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'website-design',
    title: 'Website Design & Development',
    shortDesc: 'Modern, responsive websites that turn visitors into customers.',
    points: [
      'Business websites & corporate portfolios',
      'High-converting landing pages',
      'Custom web applications & portals'
    ],
    icon: 'browser',
    badge: 'Design & Code',
    detailHeadline: 'Tailored Web Engineering for Fast-Growing Brands',
    deliverables: [
      'Bespoke Figma UI/UX architecture',
      'High-performance React & Vite frontends',
      'Mobile-first responsive optimization',
      'Interactive animations & micro-interactions',
      'Sub-second load times & WCAG compliance'
    ],
    estimatedTimeline: '2 - 4 Weeks'
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Website Development',
    shortDesc: 'Powerful online stores designed to sell and scale effortlessly.',
    points: [
      'Online store setup & bespoke architecture',
      'Seamless payment gateway integrations',
      'Smart inventory management & product variants'
    ],
    icon: 'cart',
    badge: 'Stores That Scale',
    detailHeadline: 'High-Converting Checkout & Merchandising Journeys',
    deliverables: [
      'Streamlined cart & checkout experience',
      'Global multi-currency & localized payments',
      'Catalog & product filtering mechanics',
      'Order fulfillment & CRM hooks',
      'Mobile-optimized shopping journeys'
    ],
    estimatedTimeline: '3 - 6 Weeks'
  },
  {
    id: 'ai-chatbots',
    title: 'AI Chatbot Development',
    shortDesc: 'Intelligent chatbots to engage, support, and convert customers 24/7.',
    points: [
      'Customer support & lead qualification bots',
      'Context-aware product guidance & recommendations',
      'Custom AI solutions with brand voice guardrails'
    ],
    icon: 'bot',
    badge: 'Smarter Experiences',
    detailHeadline: 'Custom Conversational Agents Grounded in Your Brand',
    deliverables: [
      'Trained on your business docs & FAQs',
      'Natural conversational multi-turn dialog',
      'Automated lead capture & CRM handoff',
      'Multi-channel web & WhatsApp deployment',
      'Continuous analytics & accuracy tuning'
    ],
    estimatedTimeline: '1 - 3 Weeks'
  },
  {
    id: 'ai-seo',
    title: 'AI SEO Services',
    shortDesc: 'Get found on search engines and grow faster with AI-augmented SEO.',
    points: [
      'On-page & deep technical SEO optimization',
      'AI-guided content optimization & keyword clusters',
      'Search visibility, structured data & rich snippets'
    ],
    icon: 'seo',
    badge: 'Growth Engine',
    detailHeadline: 'Dominating Search Engine & Generative Engine Visibility',
    deliverables: [
      'Full technical site speed & crawlability audit',
      'Rich schema.org structured data setup',
      'Semantic keyword clustering & content gap audit',
      'Generative engine optimization (GEO) strategy',
      'Transparent ranking & organic traffic tracking'
    ],
    estimatedTimeline: 'Ongoing / 4 Weeks Sprint'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: "Let's Talk",
    desc: "Tell us what you have in mind. Fill out our form or get in touch directly. We'll take the time to understand your business, your requirements and what you're looking for.",
    icon: 'search',
    activities: [
      'Fill out our enquiry form or contact us directly.',
      'Tell us about your business and your idea.',
      "We'll discuss your requirements and understand what you need.",
      "Together, we'll decide the right direction for your website."
    ]
  },
  {
    step: 2,
    title: 'Your Free Website Demo',
    desc: "Once we understand your requirements, we'll create your website design absolutely free. We'll walk you through your demo online, so you can see how your website could look and work. You pay only if you love what you see.",
    icon: 'pen',
    highlight: 'Free Demo · Pay Only If You Love It',
    activities: [
      'We create your website demo based on our discussion.',
      'We arrange an online walkthrough.',
      'You explore the design and share your feedback.',
      'We make any necessary changes to help get the design right.',
      'You decide whether you want to proceed. There is no payment required for the initial demo.'
    ]
  },
  {
    step: 3,
    title: 'We Build It & Perfect It',
    desc: 'Happy with the design? Great! Once you approve it, we move ahead with building your website. We add the final content and features, polish every detail and test everything to make sure it works smoothly.',
    icon: 'cog',
    activities: [
      'Finalise the approved website design.',
      'Build the complete website.',
      'Add your final content, images and required features.',
      'Refine the website based on the agreed requirements.',
      'Test the website across desktop, tablet and mobile.',
      'Check that everything works properly before launch.'
    ]
  },
  {
    step: 4,
    title: "Launch & We're Here to Help",
    desc: "Your website is ready to go live! But our support doesn't end there. We include one month of free maintenance to help you make adjustments, explore your new website and get comfortable with everything.",
    icon: 'rocket',
    highlight: 'Includes 1 Month Free Maintenance',
    activities: [
      'Make the website live.',
      'Complete the final checks after launch.',
      'Enjoy one month of free website maintenance.',
      'Get help with adjustments and questions during this period.',
      'Start using your new website with confidence.'
    ]
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'simran',
    name: 'Simran Bhargava',
    title: 'The Product Visionary',
    image: simranImg,
    bio: 'Drives product strategy and ensures web solutions are designed around real user needs.',
    expertise: ['Product Strategy', 'UX Direction', 'Client Alignment'],
    linkedinUrl: 'https://linkedin.com',
    avatarGradient: 'from-[#6257FF] to-[#A855F7]'
  },
  {
    id: 'ankit',
    name: 'Ankit Singh',
    title: 'The Digital Architect',
    image: ankitImg,
    bio: 'Designs and builds modern digital experiences with a focus on performance and scale.',
    expertise: ['Full-Stack Engineering', 'System Architecture', 'Modern Web'],
    linkedinUrl: 'https://linkedin.com',
    avatarGradient: 'from-[#3B82F6] to-[#6257FF]'
  },
  {
    id: 'ashu',
    name: 'Ashu Sharma',
    title: 'The AI Innovator',
    bio: 'Explores and implements AI solutions to give our clients an edge in automation and growth.',
    expertise: ['AI Integrations', 'Conversational Agents', 'Automation'],
    linkedinUrl: 'https://linkedin.com',
    avatarGradient: 'from-[#A855F7] to-[#EC4899]'
  },
  {
    id: 'garvita',
    name: 'Garvita Jain',
    title: 'Chartered Accountant & Legal Advisor',
    badge: 'CA & Legal Services Head',
    image: garvitaImg,
    bio: 'Provides end-to-end Chartered Accountancy, tax, compliance, and complete legal services to help businesses launch and scale with confidence.',
    expertise: ['CA & Tax Advisory', 'Legal Compliance', 'Business Structuring'],
    linkedinUrl: 'https://linkedin.com',
    avatarGradient: 'from-[#10B981] to-[#3B82F6]'
  },
  {
    id: 'sakshi',
    name: 'Tanvi Kapoor',
    title: 'The Growth & Marketing Strategist',
    badge: 'Marketing & Sales Head',
    image: sakshiImg,
    bio: 'Crafts brand positioning and data-driven marketing campaigns that turn online visibility into measurable customer growth.',
    expertise: ['Digital Marketing', 'Brand Growth', 'Campaign Strategy'],
    linkedinUrl: 'https://linkedin.com',
    avatarGradient: 'from-[#F59E0B] to-[#EC4899]'
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'pan-media-solutions',
    title: 'Pan Media Solutions',
    subtitle: 'Website Design & Development',
    category: 'Websites',
    allCategories: ['Client Projects', 'Websites'],
    typeBadge: 'CLIENT PROJECT',
    typeColor: 'bg-emerald-500/10 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-500/20 dark:border-emerald-400/30',
    description: 'A cutting-edge corporate digital presence engineered for Pan Media Solutions, featuring sleek responsive layouts, interactive service showcases, and seamless lead generation.',
    tags: ['Brand Redesign', 'Custom React Engine', 'SEO Structured Data'],
    metricsOrHighlight: 'Real client engagement with bespoke visual storytelling',
    previewType: 'pan-media'
  },
  {
    id: 'ecommerce-experience',
    title: 'E-commerce Experience',
    subtitle: 'Online Store Design',
    category: 'E-commerce',
    allCategories: ['E-commerce', 'Concepts & Prototypes'],
    typeBadge: 'CONCEPT',
    typeColor: 'bg-purple-500/10 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border-purple-500/20 dark:border-purple-400/30',
    description: 'A forward-thinking digital storefront exploring fluid micro-interactions, minimalist luxury typography, intuitive drawer cart transitions, and modular product merchandising.',
    tags: ['Concept Design', 'Modern Storefront', 'Fluid Cart Interactions'],
    metricsOrHighlight: 'Exploration in low-friction retail discovery and conversion',
    previewType: 'ecommerce-concept'
  },
  {
    id: 'ai-assistant-experience',
    title: 'AI Assistant Experience',
    subtitle: 'AI Chatbot Concept',
    category: 'AI Solutions',
    allCategories: ['AI Solutions', 'Concepts & Prototypes'],
    typeBadge: 'PROTOTYPE',
    typeColor: 'bg-[#6257FF]/10 dark:bg-indigo-950/75 text-[#6257FF] dark:text-[#A5B4FC] border-[#6257FF]/20 dark:border-indigo-400/35',
    description: 'An interactive conversational prototype showcasing embedded customer assistance, automated context retrieval, instant response streaming, and frictionless escalation.',
    tags: ['AI Prototype', 'Conversational UI', 'Context-Aware Assistance'],
    metricsOrHighlight: 'Interactive agent architecture tested with simulated user journeys',
    previewType: 'ai-assistant'
  }
];

export const WHY_NEW_WEB = [
  {
    id: 'creative-strategic',
    title: 'Creative & Strategic',
    desc: 'We blend design, technology and strategy.',
    icon: 'lightbulb'
  },
  {
    id: 'ai-driven',
    title: 'AI-Driven Solutions',
    desc: 'We use AI to help you work smarter and grow faster.',
    icon: 'cpu'
  },
  {
    id: 'global-perspective',
    title: 'Global Perspective',
    desc: 'We serve clients across different industries and regions.',
    icon: 'globe'
  },
  {
    id: 'ongoing-support',
    title: 'Ongoing Support',
    desc: "We're here beyond launch to support your success.",
    icon: 'headphones'
  }
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'cost',
    question: 'How much does a website cost?',
    category: 'Pricing',
    answer: 'Every project is tailored to your unique business goals, scope, and technical requirements. Indicative ranges vary based on complexity (for example, focused business websites versus custom e-commerce or AI-integrated platforms), and we provide a transparent, fixed-scope proposal after discussing your requirements and free demo.'
  },
  {
    id: 'international',
    question: 'Do you work with international clients?',
    category: 'Process',
    answer: 'Yes! We work with businesses and founders across India, the United States, and other regions worldwide using asynchronous progress updates, online design previews, and scheduled video walkthroughs across time zones.'
  },
  {
    id: 'demo-process',
    question: 'How does the demo process work?',
    category: 'Getting Started',
    answer: 'Our free consultation and website demo process has no strict time limit. You share your project objectives through our enquiry form or chat, we discuss your business and requirements, and we create a free initial website demo to walk through together online before you decide whether to proceed.'
  },
  {
    id: 'demo-included',
    question: 'What is included in the free demo?',
    category: 'Getting Started',
    answer: 'We create an initial website demo based on our discussion, walk you through how it could look and work, review your feedback, and explain clear pricing, what is included, and next steps — with zero payment required unless you love what you see and decide to proceed.'
  },
  {
    id: 'ecommerce-build',
    question: 'Do you build e-commerce websites?',
    category: 'Services',
    answer: 'Yes. We design and build modern, mobile-friendly online storefronts with structured product catalogues, smooth shopping carts, payment gateway integrations, and streamlined order management workflows.'
  },
  {
    id: 'ongoing-support',
    question: 'What support do you provide after launch?',
    category: 'Support',
    answer: 'Every launch includes one month of free website maintenance to help with adjustments and questions. After that first month, ongoing maintenance is completely optional — if you prefer to manage your website yourself or move to another team, we provide a complete backup of your website and its files.'
  }
];

export const TESTIMONIALS: import('../types').TestimonialItem[] = [];
