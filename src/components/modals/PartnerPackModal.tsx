"use client";

import { Modal } from "@/components/ui/Modal";
import { PartnerPackForm } from "@/features/partner-pack/PartnerPackForm";

export interface PartnerPackModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function PartnerPackModal({ open, onClose, onSuccess }: PartnerPackModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Partner With Renovate"
      description="Get the official partner pack, reach estimates, and custom integration options."
      className="md:max-w-screen-lg"
    >
      <PartnerPackForm
        onSuccess={() => {
          onClose();
          onSuccess();
        }}
        submitLabel="Request partner pack (PDF)"
        isModal
      />
    </Modal>
  );
}
