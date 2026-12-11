"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { WaitlistModal } from "./WaitlistModal";
import { PartnerPackModal } from "./PartnerPackModal";
import { CraftPartnerModal } from "./CraftPartnerModal";
import { SuccessModal, type SuccessVariant } from "./SuccessModal";

export type WaitlistTab = "home" | "designer";

export interface ModalContextValue {
  openWaitlist: (tab?: WaitlistTab) => void;
  openPartnerPack: () => void;
  openCraftPartner: () => void;
  openSuccess: (variant: SuccessVariant, returnFocusElement?: HTMLElement | null) => void;
  close: () => void;
}

const ModalContext = createContext<ModalContextValue | null>(null);

export interface ModalProviderProps {
  children: ReactNode;
}

export function ModalProvider({ children }: ModalProviderProps) {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [waitlistTab, setWaitlistTab] = useState<WaitlistTab>("home");
  const [partnerPackOpen, setPartnerPackOpen] = useState(false);
  const [craftPartnerOpen, setCraftPartnerOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [successVariant, setSuccessVariant] = useState<SuccessVariant>("waitlist");
  const [successReturnFocus, setSuccessReturnFocus] = useState<HTMLElement | null>(null);
  const [formReturnFocus, setFormReturnFocus] = useState<HTMLElement | null>(null);

  const openWaitlist = useCallback((tab: WaitlistTab = "home") => {
    setFormReturnFocus(
      document.activeElement instanceof HTMLElement ? document.activeElement : null,
    );
    setWaitlistTab(tab);
    setWaitlistOpen(true);
    setPartnerPackOpen(false);
    setCraftPartnerOpen(false);
    setSuccessOpen(false);
  }, []);

  const openPartnerPack = useCallback(() => {
    setFormReturnFocus(
      document.activeElement instanceof HTMLElement ? document.activeElement : null,
    );
    setPartnerPackOpen(true);
    setCraftPartnerOpen(false);
    setWaitlistOpen(false);
    setSuccessOpen(false);
  }, []);
  const openCraftPartner = useCallback(() => {
    setFormReturnFocus(
      document.activeElement instanceof HTMLElement ? document.activeElement : null,
    );
    setCraftPartnerOpen(true);
    setWaitlistOpen(false);
    setPartnerPackOpen(false);
    setSuccessOpen(false);
  }, []);
  const openSuccess = useCallback(
    (variant: SuccessVariant, returnFocusElement?: HTMLElement | null) => {
      setSuccessVariant(variant);
      setSuccessReturnFocus(returnFocusElement ?? formReturnFocus);
      setWaitlistOpen(false);
      setPartnerPackOpen(false);
      setCraftPartnerOpen(false);
      setSuccessOpen(true);
    },
    [formReturnFocus],
  );
  const closeWaitlist = useCallback(() => setWaitlistOpen(false), []);
  const closePartnerPack = useCallback(() => setPartnerPackOpen(false), []);
  const closeCraftPartner = useCallback(() => setCraftPartnerOpen(false), []);
  const closeSuccess = useCallback(() => setSuccessOpen(false), []);
  const close = useCallback(() => {
    setWaitlistOpen(false);
    setPartnerPackOpen(false);
    setCraftPartnerOpen(false);
    setSuccessOpen(false);
  }, []);

  return (
    <ModalContext.Provider
      value={{ openWaitlist, openPartnerPack, openCraftPartner, openSuccess, close }}
    >
      {children}
      <WaitlistModal
        open={waitlistOpen}
        initialTab={waitlistTab}
        onClose={closeWaitlist}
        onSuccess={() => {
          closeWaitlist();
          openSuccess("waitlist");
        }}
      />
      <PartnerPackModal
        open={partnerPackOpen}
        onClose={closePartnerPack}
        onSuccess={() => openSuccess("partner")}
      />
      <CraftPartnerModal
        open={craftPartnerOpen}
        onClose={closeCraftPartner}
        onSuccess={() => {
          closeCraftPartner();
          openSuccess("craft-partner", formReturnFocus);
        }}
      />
      <SuccessModal
        open={successOpen}
        variant={successVariant}
        onClose={closeSuccess}
        returnFocusElement={successReturnFocus}
      />
    </ModalContext.Provider>
  );
}

export function useModal(): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used within ModalProvider");
  return context;
}
