export const CONSENT_VERSION = 1;
export const CONSENT_COOKIE_NAME = "renovate_consent";
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180;

export interface ConsentChoice {
  analytics: boolean;
}

export interface ConsentRecord extends ConsentChoice {
  v: number;
  ts: number;
}

const consentListeners = new Set<() => void>();
let clientHasHydrated = false;

export function subscribeConsent(listener: () => void): () => void {
  consentListeners.add(listener);
  if (typeof window !== "undefined" && !clientHasHydrated) {
    clientHasHydrated = true;
    queueMicrotask(() => consentListeners.forEach((notify) => notify()));
  }

  return () => consentListeners.delete(listener);
}

export function getConsentSnapshot(): string {
  if (typeof document === "undefined") return "server";

  const cookie = getConsentCookieValue() ?? "";
  return `${clientHasHydrated ? "ready" : "pending"}:${cookie}`;
}

function notifyConsentListeners(): void {
  consentListeners.forEach((listener) => listener());
}

function getConsentCookieValue(): string | null {
  if (typeof document === "undefined") return null;

  const prefix = `${CONSENT_COOKIE_NAME}=`;
  const cookie = document.cookie.split(";").map((part) => part.trim());
  const value = cookie.find((part) => part.startsWith(prefix));
  return value ? value.slice(prefix.length) : null;
}

export function readConsent(): ConsentRecord | null {
  const raw = getConsentCookieValue();
  if (!raw) return null;

  try {
    const record = JSON.parse(decodeURIComponent(raw)) as Partial<ConsentRecord>;
    const now = Date.now();
    if (
      record.v !== CONSENT_VERSION ||
      typeof record.analytics !== "boolean" ||
      typeof record.ts !== "number" ||
      !Number.isFinite(record.ts) ||
      record.ts > now + 5 * 60 * 1000 ||
      now - record.ts >= CONSENT_MAX_AGE_SECONDS * 1000
    ) {
      return null;
    }

    return { v: CONSENT_VERSION, analytics: record.analytics, ts: record.ts };
  } catch {
    return null;
  }
}

export function writeConsent({ analytics }: ConsentChoice): void {
  if (typeof document === "undefined") return;

  const record: ConsentRecord = { v: CONSENT_VERSION, analytics, ts: Date.now() };
  const expires = new Date(record.ts + CONSENT_MAX_AGE_SECONDS * 1000).toUTCString();
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE_NAME}=${encodeURIComponent(JSON.stringify(record))}; Expires=${expires}; Max-Age=${CONSENT_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
  notifyConsentListeners();
}

function getAnalyticsCookieNames(): Set<string> {
  const names = new Set(["_ga", "_gid"]);
  if (typeof document === "undefined") return names;

  for (const entry of document.cookie.split(";")) {
    const name = entry.trim().split("=", 1)[0];
    if (name.startsWith("_ga_")) names.add(name);
  }
  return names;
}

export function clearAnalyticsCookies(): void {
  if (typeof document === "undefined") return;

  const hostname = window.location.hostname;
  const labels = hostname.split(".");
  const parentDomain = labels.length > 2 ? labels.slice(1).join(".") : null;
  const domains = new Set<string | null>([null, hostname, `.${hostname}`]);
  if (parentDomain) {
    domains.add(parentDomain);
    domains.add(`.${parentDomain}`);
  }

  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  const expired = "Thu, 01 Jan 1970 00:00:00 GMT";
  for (const name of getAnalyticsCookieNames()) {
    for (const domain of domains) {
      const domainAttribute = domain ? `; Domain=${domain}` : "";
      document.cookie = `${name}=; Expires=${expired}; Max-Age=0; Path=/; SameSite=Lax${domainAttribute}${secure}`;
    }
  }
}
