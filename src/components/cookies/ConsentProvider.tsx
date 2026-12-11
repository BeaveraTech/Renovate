"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  clearAnalyticsCookies,
  getConsentSnapshot,
  readConsent,
  subscribeConsent,
  writeConsent,
} from "@/lib/consent";

type ConsentStatus = "unknown" | "decided";

export interface ConsentContextValue {
  status: ConsentStatus;
  analytics: boolean;
  ready: boolean;
  preferencesOpen: boolean;
  accept: () => void;
  reject: () => void;
  save: (choice: { analytics: boolean }) => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);
const getServerConsentSnapshot = () => "server";

declare global {
  interface Window {
    openCookiePreferences?: () => void;
  }
}

function setAnalyticsDisabled(disabled: boolean): void {
  const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
  if (!measurementId) return;

  const key = `ga-disable-${measurementId}`;
  (window as unknown as Record<string, boolean | undefined>)[key] = disabled;
}

export interface ConsentProviderProps {
  children: ReactNode;
}

export function ConsentProvider({ children }: ConsentProviderProps) {
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot,
  );
  const ready = snapshot.startsWith("ready:");
  const consent = ready ? readConsent() : null;
  const analytics = consent?.analytics ?? false;
  const status: ConsentStatus = consent ? "decided" : "unknown";
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    if (!ready) return;
    setAnalyticsDisabled(!analytics);
    if (!analytics) clearAnalyticsCookies();
  }, [analytics, ready]);

  const openPreferences = useCallback(() => setPreferencesOpen(true), []);
  const closePreferences = useCallback(() => setPreferencesOpen(false), []);

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    window.openCookiePreferences = openPreferences;
    return () => {
      if (window.openCookiePreferences === openPreferences) {
        delete window.openCookiePreferences;
      }
    };
  }, [openPreferences]);

  const save = useCallback(
    ({ analytics: nextAnalytics }: { analytics: boolean }) => {
      const withdrawingAnalytics = analytics && !nextAnalytics;
      writeConsent({ analytics: nextAnalytics });
      setPreferencesOpen(false);
      setAnalyticsDisabled(!nextAnalytics);

      if (!nextAnalytics) clearAnalyticsCookies();
      if (withdrawingAnalytics) window.location.reload();
    },
    [analytics],
  );

  const accept = useCallback(() => save({ analytics: true }), [save]);
  const reject = useCallback(() => save({ analytics: false }), [save]);
  const value = useMemo(
    () => ({
      status,
      analytics,
      ready,
      preferencesOpen,
      accept,
      reject,
      save,
      openPreferences,
      closePreferences,
    }),
    [
      status,
      analytics,
      ready,
      preferencesOpen,
      accept,
      reject,
      save,
      openPreferences,
      closePreferences,
    ],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) throw new Error("useConsent must be used within ConsentProvider");
  return context;
}
