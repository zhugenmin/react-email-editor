import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ColumnBlock } from '../types';
import { BlockRenderer } from './blocks/BlockRenderer';
import { useEmailBuilder } from '../contexts/EmailBuilderContext';
import { getInlineStyles } from '../utils/styleConverter';

interface ColumnRendererProps {
  column: ColumnBlock;
}

export const ColumnRenderer: React.FC<ColumnRendererProps> = ({ column }) => {
  const { selectedBlockId, setSelectedBlockId, deleteBlock, duplicateBlock, moveBlock, blocks } = useEmailBuilder();
  const isSelected = selectedBlockId === column.id;

  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: column.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedBlockId(column.id);
  };

  const columnIndex = blocks.findIndex((b) => b.id === column.id);
  const canMoveUp = columnIndex > 0;
  const canMoveDown = columnIndex < blocks.length - 1;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`email-column ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
    >
      {isSelected && (
        <div className="block-toolbar">
          <button onClick={() => duplicateBlock(column.id)} title="Duplicate">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4V2h8v8h-2M2 6h8v8H2V6z" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          {canMoveUp && (
            <button onClick={() => moveBlock(column.id, 'up')} title="Move Up">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 12V4M4 8l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
          {canMoveDown && (
            <button onClick={() => moveBlock(column.id, 'down')} title="Move Down">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 4v8M4 8l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          )}
          <button onClick={() => deleteBlock(column.id)} title="Delete">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 4h10M6 4V3h4v1M5 4v9h6V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      <div
        className="drag-handle"
        {...attributes}
        {...listeners}
        title="Drag to reorder"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M6 3h4M6 8h4M6 13h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      <div
        className="email-column-inner"
        style={getInlineStyles(column.contentStyles || { desktop: {}, mobile: {} })}
      >
        <div className="email-column-content">
          {column.children.map((content) => (
            <div
              key={content.id}
              className="email-content"
              style={{
                width: content.width,
                display: 'inline-block',
                verticalAlign: 'top',
                ...getInlineStyles(content.styles),
              }}
            >
              {content.children.map((block) => (
                <BlockRenderer key={block.id} block={block} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
