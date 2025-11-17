import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ColumnBlock, EmailBlock, ContentBlock } from '../types';
import { exportToHtml } from '../utils/htmlExporter';

interface EmailBuilderContextType {
  blocks: ColumnBlock[];
  setBlocks: React.Dispatch<React.SetStateAction<ColumnBlock[]>>;
  selectedBlockId: string | null;
  setSelectedBlockId: (id: string | null) => void;
  addBlock: (blockType: 'text' | 'heading' | 'image' | 'button' | 'divider' | 'spacer') => void;
  addColumn: (columnType: 'full' | '1-1' | '1-2' | '2-1' | '1-1-1') => void;
  updateBlock: (blockId: string, updates: Partial<EmailBlock>) => void;
  deleteBlock: (blockId: string) => void;
  duplicateBlock: (blockId: string) => void;
  moveBlock: (blockId: string, direction: 'up' | 'down') => void;
  exportHtml: () => string;
  getSelectedBlock: () => EmailBlock | ColumnBlock | null;
  hasUnsavedChanges: boolean;
  setHasUnsavedChanges: (value: boolean) => void;
}

const EmailBuilderContext = createContext<EmailBuilderContextType | undefined>(undefined);

export const useEmailBuilder = () => {
  const context = useContext(EmailBuilderContext);
  if (!context) {
    throw new Error('useEmailBuilder must be used within EmailBuilderProvider');
  }
  return context;
};

interface EmailBuilderProviderProps {
  children: ReactNode;
  initialBlocks?: ColumnBlock[];
}

export const EmailBuilderProvider: React.FC<EmailBuilderProviderProps> = ({
  children,
  initialBlocks = [],
}) => {
  const [blocks, setBlocks] = useState<ColumnBlock[]>(initialBlocks);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const addBlock = useCallback((blockType: 'text' | 'heading' | 'image' | 'button' | 'divider' | 'spacer') => {
    const { createTextBlock, createHeadingBlock, createImageBlock, createButtonBlock, createDividerBlock, createSpacerBlock } = require('../utils/blockFactory');

    let newBlock: EmailBlock;
    switch (blockType) {
      case 'text':
        newBlock = createTextBlock();
        break;
      case 'heading':
        newBlock = createHeadingBlock();
        break;
      case 'image':
        newBlock = createImageBlock();
        break;
      case 'button':
        newBlock = createButtonBlock();
        break;
      case 'divider':
        newBlock = createDividerBlock();
        break;
      case 'spacer':
        newBlock = createSpacerBlock();
        break;
      default:
        return;
    }

    setBlocks((prev) => {
      const newBlocks = [...prev];
      if (newBlocks.length === 0) {
        // Create a default column if none exists
        const { createColumnBlock, createContentBlock } = require('../utils/blockFactory');
        const content = createContentBlock('100%', [newBlock]);
        const column = createColumnBlock('full', [content]);
        return [column];
      } else {
        // Add to the first content block of the last column
        const lastColumn = newBlocks[newBlocks.length - 1];
        if (lastColumn.children && lastColumn.children.length > 0) {
          const firstContent = lastColumn.children[0];
          firstContent.children.push(newBlock);
        }
      }
      return newBlocks;
    });

    setHasUnsavedChanges(true);
  }, []);

  const addColumn = useCallback((columnType: 'full' | '1-1' | '1-2' | '2-1' | '1-1-1') => {
    const { createColumnBlock } = require('../utils/blockFactory');
    const newColumn = createColumnBlock(columnType);

    setBlocks((prev) => [...prev, newColumn]);
    setHasUnsavedChanges(true);
  }, []);

  const findAndUpdateBlock = (
    blocks: ColumnBlock[],
    blockId: string,
    updater: (block: EmailBlock | ColumnBlock) => EmailBlock | ColumnBlock | null
  ): ColumnBlock[] => {
    return blocks.map((column) => {
      if (column.id === blockId) {
        const updated = updater(column);
        return updated ? (updated as ColumnBlock) : column;
      }

      return {
        ...column,
        children: column.children.map((content) => {
          const updatedChildren = content.children.map((block) => {
            if (block.id === blockId) {
              const updated = updater(block);
              return updated ? updated : block;
            }
            return block;
          }).filter(Boolean) as EmailBlock[];

          return {
            ...content,
            children: updatedChildren,
          };
        }),
      };
    });
  };

  const updateBlock = useCallback((blockId: string, updates: Partial<EmailBlock>) => {
    setBlocks((prev) =>
      findAndUpdateBlock(prev, blockId, (block) => ({
        ...block,
        ...updates,
      }))
    );
    setHasUnsavedChanges(true);
  }, []);

  const deleteBlock = useCallback((blockId: string) => {
    setBlocks((prev) => {
      // Check if it's a column
      const filteredColumns = prev.filter((col) => col.id !== blockId);

      if (filteredColumns.length !== prev.length) {
        return filteredColumns;
      }

      // Otherwise, find and remove the block from content
      return findAndUpdateBlock(prev, blockId, () => null);
    });

    if (selectedBlockId === blockId) {
      setSelectedBlockId(null);
    }
    setHasUnsavedChanges(true);
  }, [selectedBlockId]);

  const duplicateBlock = useCallback((blockId: string) => {
    setBlocks((prev) => {
      const newBlocks = [...prev];

      for (let i = 0; i < newBlocks.length; i++) {
        const column = newBlocks[i];

        // Check if the column itself is being duplicated
        if (column.id === blockId) {
          const duplicated = JSON.parse(JSON.stringify(column));
          duplicated.id = `block-${Date.now()}-${Math.random()}`;
          newBlocks.splice(i + 1, 0, duplicated);
          setHasUnsavedChanges(true);
          return newBlocks;
        }

        // Check content blocks
        for (const content of column.children) {
          for (let j = 0; j < content.children.length; j++) {
            if (content.children[j].id === blockId) {
              const duplicated = JSON.parse(JSON.stringify(content.children[j]));
              duplicated.id = `block-${Date.now()}-${Math.random()}`;
              content.children.splice(j + 1, 0, duplicated);
              setHasUnsavedChanges(true);
              return newBlocks;
            }
          }
        }
      }

      return prev;
    });
  }, []);

  const moveBlock = useCallback((blockId: string, direction: 'up' | 'down') => {
    setBlocks((prev) => {
      const newBlocks = [...prev];

      // Check if it's a column
      const columnIndex = newBlocks.findIndex((col) => col.id === blockId);
      if (columnIndex !== -1) {
        const newIndex = direction === 'up' ? columnIndex - 1 : columnIndex + 1;
        if (newIndex >= 0 && newIndex < newBlocks.length) {
          [newBlocks[columnIndex], newBlocks[newIndex]] = [newBlocks[newIndex], newBlocks[columnIndex]];
          setHasUnsavedChanges(true);
        }
        return newBlocks;
      }

      // Check content blocks
      for (const column of newBlocks) {
        for (const content of column.children) {
          const blockIndex = content.children.findIndex((b) => b.id === blockId);
          if (blockIndex !== -1) {
            const newIndex = direction === 'up' ? blockIndex - 1 : blockIndex + 1;
            if (newIndex >= 0 && newIndex < content.children.length) {
              [content.children[blockIndex], content.children[newIndex]] = [
                content.children[newIndex],
                content.children[blockIndex],
              ];
              setHasUnsavedChanges(true);
            }
            return newBlocks;
          }
        }
      }

      return prev;
    });
  }, []);

  const getSelectedBlock = useCallback((): EmailBlock | ColumnBlock | null => {
    if (!selectedBlockId) return null;

    for (const column of blocks) {
      if (column.id === selectedBlockId) {
        return column;
      }

      for (const content of column.children) {
        const block = content.children.find((b) => b.id === selectedBlockId);
        if (block) {
          return block;
        }
      }
    }

    return null;
  }, [blocks, selectedBlockId]);

  const exportHtml = useCallback(() => {
    return exportToHtml(blocks);
  }, [blocks]);

  const value: EmailBuilderContextType = {
    blocks,
    setBlocks,
    selectedBlockId,
    setSelectedBlockId,
    addBlock,
    addColumn,
    updateBlock,
    deleteBlock,
    duplicateBlock,
    moveBlock,
    exportHtml,
    getSelectedBlock,
    hasUnsavedChanges,
    setHasUnsavedChanges,
  };

  return <EmailBuilderContext.Provider value={value}>{children}</EmailBuilderContext.Provider>;
};
