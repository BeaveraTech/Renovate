"use client";

import { Modal } from "@/components/ui/Modal";
import { WaitlistForm } from "@/features/waitlist/WaitlistForm";
import type { WaitlistTab } from "./ModalProvider";

export interface WaitlistModalProps {
  open: boolean;
  initialTab: WaitlistTab;
  onClose: () => void;
  onSuccess: () => void;
}

export function WaitlistModal({ open, initialTab, onClose, onSuccess }: WaitlistModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Join the Renovate. List"
      description="Joining is 100% free, takes 1 minute, and reserves your spot for when official applications open on January 18."
      className="md:max-w-screen-lg"
    >
      <WaitlistForm
        key={`${open}-${initialTab}`}
        initialTab={initialTab}
        isModal
        onSuccess={() => {
          onClose();
          onSuccess();
        }}
      />
    </Modal>
  );
}
