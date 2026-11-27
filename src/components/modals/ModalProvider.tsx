"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { WaitlistModal } from "./WaitlistModal";
import { PartnerPackModal } from "./PartnerPackModal";

export type WaitlistTab = "designer" | "home";

export interface ModalContextValue {
  openWaitlist: (tab?: WaitlistTab) => void;
  openPartnerPack: () => void;
  close: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export interface ModalProviderProps {
  children: ReactNode;
}

export function ModalProvider({ children }: ModalProviderProps) {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistTab, setWaitlistTab] = useState<WaitlistTab>("designer");
  const [partnerPackOpen, setPartnerPackOpen] = useState(false);

  const openWaitlist = useCallback((tab: WaitlistTab = "designer") => {
    setWaitlistTab(tab);
    setWaitlistOpen(true);
  }, []);

  const openPartnerPack = useCallback(() => setPartnerPackOpen(true), []);
  const closeWaitlist = useCallback(() => setWaitlistOpen(false), []);
  const closePartnerPack = useCallback(() => setPartnerPackOpen(false), []);
  const close = useCallback(() => {
    setWaitlistOpen(false);
    setPartnerPackOpen(false);
  }, []);

  return (
    <ModalContext.Provider value={{ openWaitlist, openPartnerPack, close }}>
      {children}
      <WaitlistModal open={waitlistOpen} initialTab={waitlistTab} onClose={closeWaitlist} />
      <PartnerPackModal open={partnerPackOpen} onClose={closePartnerPack} />
    </ModalContext.Provider>
  );
}

export function useModal(): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used within ModalProvider");
  return context;
}
