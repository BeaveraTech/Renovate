"use client";

import { craftPartnerContent } from "@/content/craft-partner";
import { CraftPartnerForm } from "@/features/craft-partner/CraftPartnerForm";
import { Modal } from "@/components/ui/Modal";

export interface CraftPartnerModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CraftPartnerModal({ open, onClose, onSuccess }: CraftPartnerModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={craftPartnerContent.title}
      description={craftPartnerContent.description}
      className="md:max-w-screen-lg"
    >
      <CraftPartnerForm onSuccess={onSuccess} />
    </Modal>
  );
}
