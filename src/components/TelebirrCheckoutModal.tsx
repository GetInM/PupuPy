import React from 'react';
import { PlanType } from '../services/payment/types';
import { ReceiptUploadModal } from './ReceiptUploadModal';

interface TelebirrCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: PlanType;
  onOpenIncomingAudit?: () => void;
}

/**
 * Backwards compatibility wrapper: Renders the official CBE & Telebirr receipt
 * upload modal with integrated Gemini AI fake receipt filtering.
 */
export const TelebirrCheckoutModal: React.FC<TelebirrCheckoutModalProps> = ({
  isOpen,
  onClose,
  plan,
  onOpenIncomingAudit,
}) => {
  return (
    <ReceiptUploadModal
      isOpen={isOpen}
      onClose={onClose}
      plan={plan}
      onOpenIncomingAudit={onOpenIncomingAudit}
    />
  );
};
