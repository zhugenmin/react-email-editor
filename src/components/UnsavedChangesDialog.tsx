import React, { useEffect } from 'react';
import { UnsavedChangesDialogProps } from '../types';

export const UnsavedChangesDialog: React.FC<UnsavedChangesDialogProps> = ({
  isOpen,
  onClose,
  onSave,
  onDiscard,
  isSaving = false,
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="saiki-dialog-overlay" onClick={handleOverlayClick}>
      <div className="saiki-dialog animate-slide-in-left">
        <h2 className="saiki-dialog-title">Unsaved Changes</h2>
        <p className="saiki-dialog-description">
          You have unsaved changes. Would you like to save them before leaving?
        </p>
        <div className="saiki-dialog-actions">
          <button className="saiki-btn saiki-btn-outline" onClick={onDiscard} disabled={isSaving}>
            Discard
          </button>
          <button className="saiki-btn saiki-btn-secondary" onClick={onClose} disabled={isSaving}>
            Cancel
          </button>
          <button className="saiki-btn saiki-btn-primary" onClick={onSave} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save & Leave'}
          </button>
        </div>
      </div>
    </div>
  );
};
