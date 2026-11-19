export type ConsentChoiceStatus =
  | 'accepted_all'
  | 'rejected_non_essential'
  | 'custom';

export interface ConsentCategories {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredConsentRecord {
  version: string;
  timestamp: string;
  expiresAt: string;
  status: ConsentChoiceStatus;
  categories: ConsentCategories;
}

export const CONSENT_POLICY_VERSION = '2026-11-16-v1';
export const CONSENT_STORAGE_KEY = 'newweb-cookie-consent';
const CONSENT_TTL_DAYS = 180;

type ConsentListener = (record: StoredConsentRecord | null) => void;
const listeners = new Set<ConsentListener>();

export function getStoredConsent(): StoredConsentRecord | null {
  if (typeof window === 'undefined') return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as StoredConsentRecord;
    if (
      !parsed ||
      typeof parsed !== 'object' ||
      parsed.version !== CONSENT_POLICY_VERSION ||
      !parsed.categories ||
      typeof parsed.categories.analytics !== 'boolean' ||
      typeof parsed.categories.marketing !== 'boolean' ||
      !parsed.expiresAt
    ) {
      return null;
    }

    const expiresMs = Date.parse(parsed.expiresAt);
    if (Number.isNaN(expiresMs) || Date.now() > expiresMs) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

export function saveConsentPreferences(
  categories: Omit<ConsentCategories, 'necessary'>,
  status: ConsentChoiceStatus
): StoredConsentRecord {
  const now = new Date();
  const expires = new Date(now.getTime() + CONSENT_TTL_DAYS * 24 * 60 * 60 * 1000);

  const record: StoredConsentRecord = {
    version: CONSENT_POLICY_VERSION,
    timestamp: now.toISOString(),
    expiresAt: expires.toISOString(),
    status,
    categories: {
      necessary: true,
      analytics: Boolean(categories.analytics),
      marketing: Boolean(categories.marketing),
    },
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota / private mode failures
    }
    enforceConsentState(record);
  }

  listeners.forEach((cb) => cb(record));
  return record;
}

export function subscribeToConsentChanges(listener: ConsentListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function canUseAnalytics(): boolean {
  const record = getStoredConsent();
  return Boolean(record?.categories.analytics);
}

export function canUseMarketing(): boolean {
  const record = getStoredConsent();
  return Boolean(record?.categories.marketing);
}

/**
 * Enforces non-essential tracking gating whenever consent is saved, loaded, or withdrawn.
 * No third-party analytics or ad scripts are currently installed on NewWeb; if added later,
 * their runtime initialization and teardown hooks should be gated through this controller.
 */
export function enforceConsentState(record: StoredConsentRecord | null): void {
  if (typeof window === 'undefined') return;

  const analyticsAllowed = Boolean(record?.categories.analytics);
  const marketingAllowed = Boolean(record?.categories.marketing);

  // Expose read-only runtime state for any future consent-aware script loaders
  (window as unknown as Record<string, unknown>).__NEWWEB_CONSENT__ = {
    version: record?.version ?? CONSENT_POLICY_VERSION,
    analytics: analyticsAllowed,
    marketing: marketingAllowed,
    updatedAt: record?.timestamp ?? null,
  };

  // If analytics or marketing consent is rejected/withdrawn, ensure no known non-essential cookies persist
  if (!analyticsAllowed || !marketingAllowed) {
    clearNonEssentialCookies({
      clearAnalytics: !analyticsAllowed,
      clearMarketing: !marketingAllowed,
    });
  }
}

function clearNonEssentialCookies(opts: {
  clearAnalytics: boolean;
  clearMarketing: boolean;
}): void {
  if (typeof document === 'undefined') return;

  const prefixesToClear: string[] = [];
  if (opts.clearAnalytics) {
    prefixesToClear.push('_ga', '_gid', '_gat', '_hj', '_clck', '_clsk');
  }
  if (opts.clearMarketing) {
    prefixesToClear.push('_fbp', '_fbc', '_gcl_au', 'li_fat_id');
  }

  if (prefixesToClear.length === 0 || !document.cookie) return;

  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const name = cookie.split('=')[0]?.trim();
    if (!name) continue;
    if (prefixesToClear.some((prefix) => name === prefix || name.startsWith(prefix))) {
      document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`;
    }
  }
}

/**
 * Consent-gated, PII-free telemetry helper.
 * Never logs or forwards form contents, email addresses, phone numbers, or names.
 */
export function trackAnalyticsEventIfConsented(
  eventName: string,
  safeMetadata?: Record<string, string | number | boolean>
): boolean {
  if (!canUseAnalytics()) {
    return false;
  }

  // Strip common PII keys defensively
  const blockedKeys = new Set([
    'name',
    'fullname',
    'email',
    'phone',
    'whatsapp',
    'whatsappnumber',
    'message',
    'notes',
    'additionalnotes',
    'businessname',
  ]);

  const sanitized: Record<string, string | number | boolean> = {};
  if (safeMetadata) {
    for (const [key, value] of Object.entries(safeMetadata)) {
      if (!blockedKeys.has(key.toLowerCase())) {
        sanitized[key] = value;
      }
    }
  }

  // Hook point for future consented analytics SDK (no SDK currently installed)
  void eventName;
  void sanitized;
  return true;
}
