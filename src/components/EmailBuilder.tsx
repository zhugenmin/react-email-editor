import React, { useState, useEffect, useCallback } from 'react';
import { EmailBuilderProps, EmailTemplateData } from '../types';
import { EmailBuilderProvider, useEmailBuilder } from '../contexts/EmailBuilderContext';
import { Header } from './Header';
import { BlocksPanel } from './BlocksPanel';
import { Canvas } from './Canvas';
import { PropertiesPanel } from './PropertiesPanel';
import { UnsavedChangesDialog } from './UnsavedChangesDialog';

const EmailBuilderInner: React.FC<EmailBuilderProps> = ({
  templateName: initialTemplateName = '',
  onTemplateNameChange,
  onSave,
  onBack,
  theme,
  showHeader = true,
  className = '',
}) => {
  const [templateName, setTemplateName] = useState(initialTemplateName);
  const [showUnsavedDialog, setShowUnsavedDialog] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { blocks, exportHtml, hasUnsavedChanges, setHasUnsavedChanges } = useEmailBuilder();

  // Apply theme colors as CSS variables
  useEffect(() => {
    if (theme) {
      const root = document.documentElement;
      root.style.setProperty('--primary-color', theme.primary);
      root.style.setProperty('--secondary-color', theme.secondary);
      if (theme.accent) {
        root.style.setProperty('--accent-color', theme.accent);
      }
    }
  }, [theme]);

  // Update template name
  useEffect(() => {
    setTemplateName(initialTemplateName);
  }, [initialTemplateName]);

  const handleTemplateNameChange = (name: string) => {
    setTemplateName(name);
    setHasUnsavedChanges(true);
    onTemplateNameChange?.(name);
  };

  // Handle save action
  const handleSave = async () => {
    const html = exportHtml();
    const data: EmailTemplateData = {
      html,
      design: blocks,
      templateName,
    };

    setIsSaving(true);
    try {
      await onSave?.(data);
      setHasUnsavedChanges(false);
    } catch (error) {
      console.error('Error saving email template:', error);
    } finally {
      setIsSaving(false);
    }
  };

  // Handle back button
  const handleBack = () => {
    if (hasUnsavedChanges) {
      setShowUnsavedDialog(true);
    } else {
      onBack?.();
    }
  };

  // Handle save and leave
  const handleSaveAndLeave = async () => {
    await handleSave();
    setShowUnsavedDialog(false);
    onBack?.();
  };

  // Handle discard changes
  const handleDiscard = () => {
    setShowUnsavedDialog(false);
    setHasUnsavedChanges(false);
    onBack?.();
  };

  // Prevent accidental navigation
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [hasUnsavedChanges]);

  return (
    <>
      <div className={`saiki-email-builder ${className}`}>
        {showHeader && (
          <Header
            templateName={templateName}
            onTemplateNameChange={handleTemplateNameChange}
            onSave={handleSave}
            onBack={handleBack}
            isSaving={isSaving}
          />
        )}

        <div className="email-builder-layout">
          <BlocksPanel />
          <Canvas />
          <PropertiesPanel />
        </div>
      </div>

      <UnsavedChangesDialog
        isOpen={showUnsavedDialog}
        onClose={() => setShowUnsavedDialog(false)}
        onSave={handleSaveAndLeave}
        onDiscard={handleDiscard}
        isSaving={isSaving}
      />
    </>
  );
};

export const EmailBuilder: React.FC<EmailBuilderProps> = (props) => {
  return (
    <EmailBuilderProvider initialBlocks={props.defaultBlocks || []}>
      <EmailBuilderInner {...props} />
    </EmailBuilderProvider>
  );
};
