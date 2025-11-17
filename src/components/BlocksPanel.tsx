import React from 'react';
import { useEmailBuilder } from '../contexts/EmailBuilderContext';

export const BlocksPanel: React.FC = () => {
  const { addBlock, addColumn } = useEmailBuilder();

  const contentBlocks = [
    { type: 'text' as const, icon: 'T', label: 'Text' },
    { type: 'heading' as const, icon: 'H', label: 'Heading' },
    { type: 'image' as const, icon: '🖼', label: 'Image' },
    { type: 'button' as const, icon: '🔘', label: 'Button' },
    { type: 'divider' as const, icon: '─', label: 'Divider' },
    { type: 'spacer' as const, icon: '↕', label: 'Spacer' },
  ];

  const layoutBlocks = [
    { type: 'full' as const, icon: '▬', label: '1 Column' },
    { type: '1-1' as const, icon: '▬▬', label: '2 Columns' },
    { type: '1-1-1' as const, icon: '▬▬▬', label: '3 Columns' },
  ];

  return (
    <div className="blocks-panel">
      <div className="blocks-panel-section">
        <h3 className="blocks-panel-title">Content</h3>
        <div className="blocks-panel-grid">
          {contentBlocks.map((block) => (
            <button
              key={block.type}
              className="block-item"
              onClick={() => addBlock(block.type)}
              title={block.label}
            >
              <span className="block-icon">{block.icon}</span>
              <span className="block-label">{block.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="blocks-panel-section">
        <h3 className="blocks-panel-title">Layout</h3>
        <div className="blocks-panel-grid">
          {layoutBlocks.map((block) => (
            <button
              key={block.type}
              className="block-item"
              onClick={() => addColumn(block.type)}
              title={block.label}
            >
              <span className="block-icon">{block.icon}</span>
              <span className="block-label">{block.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
