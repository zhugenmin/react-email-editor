import React from 'react';
import { useEmailBuilder } from '../contexts/EmailBuilderContext';

interface HeaderProps {
  templateName: string;
  onTemplateNameChange: (name: string) => void;
  onSave: () => void;
  onBack: () => void;
  isSaving?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  templateName,
  onTemplateNameChange,
  onSave,
  onBack,
  isSaving = false,
}) => {
  const { exportHtml } = useEmailBuilder();

  const handleExport = () => {
    const html = exportHtml();
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${templateName || 'email-template'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="saiki-email-builder-header animate-fade-in">
      <div className="saiki-email-builder-header-left">
        <button
          className="saiki-btn saiki-btn-outline"
          onClick={onBack}
          disabled={isSaving}
          title="Go back"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>
        <input
          type="text"
          className="saiki-email-builder-title-input"
          value={templateName}
          onChange={(e) => onTemplateNameChange(e.target.value)}
          placeholder="Untitled Email Template"
          disabled={isSaving}
        />
      </div>
      <div className="saiki-email-builder-header-right">
        <button className="saiki-btn saiki-btn-secondary" onClick={handleExport} title="Export HTML">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2v8M5 7l3 3 3-3M3 12h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Export
        </button>
        <button className="saiki-btn saiki-btn-primary" onClick={onSave} disabled={isSaving}>
          {isSaving ? (
            <>
              <svg className="animate-spin" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="32" strokeDashoffset="8" />
              </svg>
              Saving...
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M12.667 14H3.333A1.333 1.333 0 0 1 2 12.667V3.333A1.333 1.333 0 0 1 3.333 2h7.334L14 5.333v7.334A1.333 1.333 0 0 1 12.667 14z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M11.333 14v-5.333H4.667V14M4.667 2v4h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Save
            </>
          )}
        </button>
      </div>
    </div>
  );
};
