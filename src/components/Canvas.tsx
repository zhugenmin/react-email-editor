import React from 'react';
import { DndContext, DragEndEvent, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { useEmailBuilder } from '../contexts/EmailBuilderContext';
import { ColumnRenderer } from './ColumnRenderer';

export const Canvas: React.FC = () => {
  const { blocks, setBlocks, setSelectedBlockId } = useEmailBuilder();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      setBlocks((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  const handleCanvasClick = () => {
    setSelectedBlockId(null);
  };

  return (
    <div className="email-canvas" onClick={handleCanvasClick}>
      <div className="email-canvas-inner">
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
            {blocks.map((column) => (
              <ColumnRenderer key={column.id} column={column} />
            ))}
          </SortableContext>
        </DndContext>

        {blocks.length === 0 && (
          <div className="email-canvas-empty">
            <p>Drag blocks here to start building your email</p>
          </div>
        )}
      </div>
    </div>
  );
};
