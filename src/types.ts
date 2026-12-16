export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  points: string[];
  icon: 'browser' | 'cart' | 'bot' | 'seo';
  badge: string;
  detailHeadline: string;
  deliverables: string[];
  estimatedTimeline: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  desc: string;
  icon: 'search' | 'pen' | 'cog' | 'rocket';
  highlight?: string;
  activities: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  badge?: string;
  image?: string;
  bio: string;
  expertise: string[];
  linkedinUrl: string;
  avatarGradient: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'Client Projects' | 'Websites' | 'E-commerce' | 'AI Solutions' | 'Concepts & Prototypes';
  allCategories: ('Client Projects' | 'Websites' | 'E-commerce' | 'AI Solutions' | 'Concepts & Prototypes')[];
  typeBadge: 'CLIENT PROJECT' | 'CONCEPT' | 'PROTOTYPE';
  typeColor: string;
  description: string;
  tags: string[];
  metricsOrHighlight: string;
  previewType: 'pan-media' | 'ecommerce-concept' | 'ai-assistant';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface DemoFormData {
  fullName: string;
  email: string;
  businessName: string;
  country: string;
  whatsappNumber: string;
  preferredContact: 'Email' | 'WhatsApp' | '';
  projectType: string[];
  targetTimeline: string;
  designPreference: string;
  referenceLinks: string;
  estimatedBudget: string;
  additionalNotes: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  clientName: string;
  role: string;
  company: string;
  service: string;
  outcome: string;
  avatarGradient: string;
}
