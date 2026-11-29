import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Modal } from './Modal';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  isDestructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  isDestructive = false,
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel} title={title} maxWidth="max-w-md">
      <div className="flex gap-4 items-start py-2">
        <div className={`p-3 rounded-full flex-shrink-0 ${isDestructive ? 'bg-red-100 text-red-600' : 'bg-sand/40 text-forest'}`}>
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <p className="text-charcoal/80 text-sm leading-relaxed">{message}</p>
        </div>
      </div>
      <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-sand/30">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-charcoal/80 hover:bg-sand/30 rounded-xl transition-colors"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          className={`px-5 py-2 text-sm font-semibold text-white rounded-xl shadow-xs transition-colors ${
            isDestructive
              ? 'bg-red-600 hover:bg-red-700 focus:ring-2 focus:ring-red-500'
              : 'bg-forest hover:bg-forest-light focus:ring-2 focus:ring-forest'
          }`}
        >
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
};
