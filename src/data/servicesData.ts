import { SERVICE_IMAGE_ASSETS, ServiceId } from './serviceAssets';

export interface ServiceOffering {
  id: ServiceId;
  heading: string;
  shortLabel: string;
  lead: string;
  description: string;
  highlights: string[];
  note?: string;
  imageSrc: string;
  imageAlt: string;
  accent: {
    text: string;
    borderHover: string;
    softBg: string;
    dotBg: string;
    ringColor: string;
    buttonHover: string;
  };
}

export const SERVICES_SECTION_COPY = {
  positioning: 'NewWeb is a complete business growth partner.',
  headline: 'One idea. Every move that brings it to life.',
  intro:
    'Start by launching a credible digital foundation, then tap into commerce, automation, search visibility, marketing, chartered advisory, and physical brand presence under one cohesive roof as your business grows.'
};

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: 'website-design',
    heading: 'WEBSITE DESIGN & DEVELOPMENT',
    shortLabel: 'Websites',
    lead: 'Credible digital foundations built for businesses, brands, and entrepreneurs.',
    description:
      'Your website is often the first place prospective clients evaluate your business. We craft clean, purposeful websites that look refined, run smoothly across every screen size, and establish lasting online credibility.',
    highlights: [
      'Business websites & corporate websites',
      'Portfolio websites & focused landing pages',
      'Custom website design & modern UI/UX design',
      'Static and dynamic websites built to fit your workflow',
      'Responsive development for mobile, tablet and desktop',
      'Ongoing website maintenance and improvements'
    ],
    imageSrc: SERVICE_IMAGE_ASSETS['website-design'],
    imageAlt: 'Laptop, tablet, and mobile devices displaying a responsive modern business website on a bright studio desk',
    accent: {
      text: 'text-[#0284C7] dark:text-sky-400',
      borderHover: 'hover:border-sky-300/90 dark:hover:border-sky-500/45',
      softBg: 'from-[#EAF2FF]/80 via-white to-sky-50/60',
      dotBg: 'bg-sky-500',
      ringColor: 'ring-sky-500/20',
      buttonHover: 'hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7]'
    }
  },
  {
    id: 'ecommerce',
    heading: 'E-COMMERCE',
    shortLabel: 'E-Commerce',
    lead: 'Complete online shopping journeys built to help businesses sell products and services online.',
    description:
      'Selling online requires far more than listing items on a page. We build cohesive storefronts where browsing, cart updates, secure payments, and order management come together into a smooth buying experience on every device.',
    highlights: [
      'E-commerce website development & online storefronts',
      'Structured product catalogues with clear navigation',
      'Smooth shopping cart and checkout flows',
      'Trusted payment gateway integration',
      'Streamlined order management workflows',
      'Mobile-friendly shopping experience & custom e-commerce functionality'
    ],
    imageSrc: SERVICE_IMAGE_ASSETS['ecommerce'],
    imageAlt: 'Laptop and smartphone displaying a clean online storefront and mobile checkout experience on travertine stone',
    accent: {
      text: 'text-[#6257FF] dark:text-[#818CF8]',
      borderHover: 'hover:border-indigo-300/90 dark:hover:border-indigo-400/50',
      softBg: 'from-[#F3EEFF]/70 via-white to-indigo-50/50',
      dotBg: 'bg-[#6257FF]',
      ringColor: 'ring-[#6257FF]/20',
      buttonHover: 'hover:bg-[#6257FF] hover:text-white hover:border-[#6257FF]'
    }
  },
  {
    id: 'ai-chatbots',
    heading: 'AI CHATBOTS & SOLUTIONS',
    shortLabel: 'AI Chatbots',
    lead: 'Practical AI assistants that handle everyday customer conversations and routine workflows.',
    description:
      'Automate repetitive customer interactions without losing helpfulness or clarity. Our practical AI solutions answer visitor enquiries, schedule appointments, check order updates, and route qualified leads directly to your team.',
    highlights: [
      'AI-powered customer support chatbots & website chatbots',
      'Interactive appointment booking assistants',
      'Prompt enquiry handling & order status assistance',
      'Structured lead qualification and routing',
      'Custom AI-powered business solutions tailored to your operations'
    ],
    imageSrc: SERVICE_IMAGE_ASSETS['ai-chatbots'],
    imageAlt: 'Bright desktop monitor displaying a clean white web chatbot interface handling appointment scheduling and order status updates',
    accent: {
      text: 'text-teal-700 dark:text-teal-300',
      borderHover: 'hover:border-teal-300/90 dark:hover:border-teal-400/45',
      softBg: 'from-teal-50/70 via-white to-cyan-50/50',
      dotBg: 'bg-teal-600',
      ringColor: 'ring-teal-500/20',
      buttonHover: 'hover:bg-teal-600 hover:text-white hover:border-teal-600'
    }
  },
  {
    id: 'ai-seo',
    heading: 'AI SEO & DIGITAL VISIBILITY',
    shortLabel: 'AI SEO',
    lead: 'Structured search optimisation designed to help customers discover your business online.',
    description:
      'Strong websites perform best when people actively searching for your offerings can find them. We combine technical audits, careful keyword research, content refinement, and AI-assisted SEO strategies to strengthen your organic search visibility over time.',
    highlights: [
      'Search engine optimisation & comprehensive website SEO audits',
      'On-page SEO & clean technical SEO foundations',
      'Targeted keyword research & practical content optimisation',
      'Local SEO for regional business discovery',
      'AI-assisted SEO strategies for steady search visibility improvement'
    ],
    imageSrc: SERVICE_IMAGE_ASSETS['ai-seo'],
    imageAlt: 'SEO specialist workstation displaying organic search performance graphs, keyword tables, and technical audit scores',
    accent: {
      text: 'text-emerald-700 dark:text-emerald-300',
      borderHover: 'hover:border-emerald-300/90 dark:hover:border-emerald-400/45',
      softBg: 'from-emerald-50/70 via-white to-sky-50/40',
      dotBg: 'bg-emerald-600',
      ringColor: 'ring-emerald-500/20',
      buttonHover: 'hover:bg-emerald-600 hover:text-white hover:border-emerald-600'
    }
  },
  {
    id: 'marketing-sales',
    heading: 'MARKETING & SALES',
    shortLabel: 'Marketing & Sales',
    lead: 'Coordinated marketing and sales support to reach customers and convert interest into revenue.',
    description:
      'Visibility only matters when it connects to real commercial momentum. Beyond social posts, we structure full-funnel campaigns, paid advertising, clear brand communication, and performance tracking to support your sales pipeline.',
    highlights: [
      'Digital marketing strategy & structured campaign planning',
      'Social media marketing & consistent social media management',
      'Paid advertising management & tailored marketing creatives',
      'Clear brand communication across customer touchpoints',
      'Sales funnel strategy & ongoing marketing performance analysis'
    ],
    imageSrc: SERVICE_IMAGE_ASSETS['marketing-sales'],
    imageAlt: 'Marketing workspace monitor and tablet showing social media campaign grids, ad metrics, and sales funnel analytics',
    accent: {
      text: 'text-rose-700 dark:text-rose-300',
      borderHover: 'hover:border-rose-300/90 dark:hover:border-rose-400/45',
      softBg: 'from-rose-50/60 via-white to-indigo-50/40',
      dotBg: 'bg-rose-600',
      ringColor: 'ring-rose-500/20',
      buttonHover: 'hover:bg-rose-600 hover:text-white hover:border-rose-600'
    }
  },
  {
    id: 'ca-business',
    heading: 'CA & BUSINESS SERVICES',
    shortLabel: 'CA & Business',
    lead: 'Focused tax and business structuring support integrated into your NewWeb journey.',
    description:
      'Building a business goes hand in hand with staying compliant and structured. Through an integrated NewWeb service experience, clients gain direct access to reliable Indian tax and incorporation guidance without having to coordinate disconnected advisors.',
    highlights: [
      'Lower TDS certificate assistance',
      'ITR filing',
      'Tax consultations',
      'NRI property tax matters in India',
      'Company formation in India'
    ],
    note: 'Delivered with the expertise of an established independent CA practice with more than 35 years of experience.',
    imageSrc: SERVICE_IMAGE_ASSETS['ca-business'],
    imageAlt: 'Client meeting via laptop video consultation with an experienced senior tax advisor in a bright, trustworthy office',
    accent: {
      text: 'text-slate-800 dark:text-slate-200',
      borderHover: 'hover:border-slate-400/90 dark:hover:border-slate-500/60',
      softBg: 'from-slate-100/80 via-white to-blue-50/50',
      dotBg: 'bg-slate-700 dark:bg-slate-500',
      ringColor: 'ring-slate-500/20',
      buttonHover: 'hover:bg-slate-900 dark:hover:bg-slate-100 hover:text-white dark:hover:text-slate-950 hover:border-slate-900 dark:hover:border-slate-100'
    }
  },
  {
    id: 'signage-branding',
    heading: 'SIGNAGE & BRANDING',
    shortLabel: 'Signage & Branding',
    lead: 'Physical brand environments that bring your digital identity into real-world commercial spaces.',
    description:
      'A memorable brand should look just as cohesive on a storefront or reception wall as it does on a screen. We bridge your online aesthetic and physical location with crisp illuminated signage, architectural displays, and tailored brand visuals.',
    highlights: [
      'Outdoor signage & custom indoor signage',
      'LED signage and LED displays',
      'Cohesive storefront branding & illuminated signs',
      'Custom brand displays for commercial interiors',
      'Physical brand identity and visual communication'
    ],
    imageSrc: SERVICE_IMAGE_ASSETS['signage-branding'],
    imageAlt: 'Modern commercial storefront with halo-illuminated 3D dimensional signage and interior architectural LED display',
    accent: {
      text: 'text-amber-800 dark:text-amber-300',
      borderHover: 'hover:border-amber-300/90 dark:hover:border-amber-400/45',
      softBg: 'from-amber-50/60 via-white to-slate-50/70',
      dotBg: 'bg-amber-600',
      ringColor: 'ring-amber-500/20',
      buttonHover: 'hover:bg-amber-700 hover:text-white hover:border-amber-700'
    }
  }
];
