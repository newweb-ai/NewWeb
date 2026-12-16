export type LegalPageSlug =
  | 'privacy-policy'
  | 'terms-and-conditions'
  | 'cookie-policy'
  | 'refund-policy';

export interface CookieInventoryRow {
  name: string;
  storageType: string;
  category: 'Strictly Necessary' | 'Analytics & Performance' | 'Marketing & Advertising';
  purpose: string;
  duration: string;
  provider: string;
}

export const ACTUAL_STORAGE_INVENTORY: CookieInventoryRow[] = [
  {
    name: 'newweb-theme',
    storageType: 'Browser localStorage',
    category: 'Strictly Necessary',
    purpose: 'Remembers your selected light or dark visual theme across page visits.',
    duration: 'Persists until cleared in your browser',
    provider: 'NewWeb (First-party)',
  },
  {
    name: 'newweb-cookie-consent',
    storageType: 'Browser localStorage',
    category: 'Strictly Necessary',
    purpose:
      'Records your cookie consent decision, category preferences, policy version, and timestamp so we respect your choice and do not re-prompt unnecessarily.',
    duration: '180 days (or until withdrawn / policy updated)',
    provider: 'NewWeb (First-party)',
  },
];

export const LAST_UPDATED_DATE = '16 November 2026';

export const BUSINESS_CONTACT = {
  brandName: 'NewWeb (also styled New Web)',
  supportEmail: 'contact@newweb.solutions',
  legalEntityNotice:
    '[To be confirmed: Legal business / operating entity name and registration details]',
  registeredAddressNotice:
    '[To be confirmed: Registered / principal business address]',
  whatsappNotice:
    '[To be confirmed: Verified WhatsApp Business phone number — placeholder widget number should be replaced prior to launch]',
  governingLawNotice:
    '[To be confirmed by legal counsel: Applicable governing law and dispute resolution jurisdiction]',
};
