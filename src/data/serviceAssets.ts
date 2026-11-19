import webDesignImg from '../assets/images/service_web_design_1794697229342.jpg';
import ecommerceImg from '../assets/images/service_ecommerce_1794697230331.jpg';
import aiChatbotsImg from '../assets/images/service_ai_chatbots_1794697230988.jpg';
import aiSeoImg from '../assets/images/service_ai_seo_1794697231739.jpg';
import marketingSalesImg from '../assets/images/service_marketing_sales_1794697232391.jpg';
import caBusinessImg from '../assets/images/service_ca_business_1794697233264.jpg';
import signageBrandingImg from '../assets/images/service_signage_branding_1794697233695.jpg';

export type ServiceId =
  | 'website-design'
  | 'ecommerce'
  | 'ai-chatbots'
  | 'ai-seo'
  | 'marketing-sales'
  | 'ca-business'
  | 'signage-branding';

/**
 * Centralized service image map.
 * Replace any image path independently here without modifying layout or component code.
 */
export const SERVICE_IMAGE_ASSETS: Record<ServiceId, string> = {
  'website-design': webDesignImg,
  'ecommerce': ecommerceImg,
  'ai-chatbots': aiChatbotsImg,
  'ai-seo': aiSeoImg,
  'marketing-sales': marketingSalesImg,
  'ca-business': caBusinessImg,
  'signage-branding': signageBrandingImg
};
