import React from 'react';
import { EmailBlock } from '../../types';
import { getInlineStyles } from '../../utils/styleConverter';
import { useEmailBuilder } from '../../contexts/EmailBuilderContext';

interface BlockRendererProps {
  block: EmailBlock;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ block }) => {
  const { selectedBlockId, setSelectedBlockId } = useEmailBuilder();
  const isSelected = selectedBlockId === block.id;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedBlockId(block.id);
  };

  const containerStyle: React.CSSProperties = {
    position: 'relative',
    cursor: 'pointer',
    outline: isSelected ? '2px solid var(--primary-color, #171717)' : 'none',
    outlineOffset: '2px',
  };

  const renderContent = () => {
    switch (block.key) {
      case 'text':
        return (
          <div
            style={getInlineStyles(block.styles)}
            dangerouslySetInnerHTML={{ __html: block.text }}
          />
        );

      case 'heading': {
        const Tag = block.type || 'h2';
        return (
          <Tag
            style={getInlineStyles(block.styles)}
            dangerouslySetInnerHTML={{ __html: block.text }}
          />
        );
      }

      case 'image':
        return (
          <div style={getInlineStyles(block.contentStyles || { desktop: {}, mobile: {} })}>
            {block.type === 'link' && block.linkURL ? (
              <a href={block.linkURL} target="_blank" rel="noopener noreferrer">
                <img
                  src={block.src}
                  alt={block.alt}
                  style={getInlineStyles(block.styles)}
                />
              </a>
            ) : (
              <img
                src={block.src}
                alt={block.alt}
                style={getInlineStyles(block.styles)}
              />
            )}
          </div>
        );

      case 'button':
        return (
          <div style={getInlineStyles(block.contentStyles || { desktop: {}, mobile: {} })}>
            <a
              href={block.linkURL}
              target="_blank"
              rel="noopener noreferrer"
              style={getInlineStyles(block.styles)}
            >
              {block.text}
            </a>
          </div>
        );

      case 'divider':
        return (
          <div style={getInlineStyles(block.contentStyles || { desktop: {}, mobile: {} })}>
            <div style={getInlineStyles(block.styles)} />
          </div>
        );

      case 'spacer':
        return (
          <div
            style={{
              height: block.height || 20,
              lineHeight: `${block.height || 20}px`,
            }}
          >
            &nbsp;
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={containerStyle} onClick={handleClick}>
      {renderContent()}
    </div>
  );
};
