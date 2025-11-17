import React, { useState, useEffect } from 'react';
import { useEmailBuilder } from '../contexts/EmailBuilderContext';
import { EmailBlock } from '../types';

export const PropertiesPanel: React.FC = () => {
  const { getSelectedBlock, updateBlock, selectedBlockId } = useEmailBuilder();
  const selectedBlock = getSelectedBlock();

  if (!selectedBlock || !selectedBlockId) {
    return (
      <div className="properties-panel">
        <div className="properties-panel-empty">
          <p>Select a block to edit its properties</p>
        </div>
      </div>
    );
  }

  return (
    <div className="properties-panel">
      <h3 className="properties-panel-title">Properties</h3>

      <div className="properties-panel-content">
        {selectedBlock.key === 'text' && <TextProperties block={selectedBlock} updateBlock={updateBlock} />}
        {selectedBlock.key === 'heading' && <HeadingProperties block={selectedBlock} updateBlock={updateBlock} />}
        {selectedBlock.key === 'image' && <ImageProperties block={selectedBlock} updateBlock={updateBlock} />}
        {selectedBlock.key === 'button' && <ButtonProperties block={selectedBlock} updateBlock={updateBlock} />}
        {selectedBlock.key === 'spacer' && <SpacerProperties block={selectedBlock} updateBlock={updateBlock} />}
        {selectedBlock.key === 'column' && <ColumnProperties block={selectedBlock} />}

        <StyleProperties block={selectedBlock} updateBlock={updateBlock} />
      </div>
    </div>
  );
};

const TextProperties: React.FC<{ block: any; updateBlock: Function }> = ({ block, updateBlock }) => (
  <div className="property-group">
    <label>Text Content</label>
    <textarea
      value={block.text}
      onChange={(e) => updateBlock(block.id, { text: e.target.value })}
      rows={4}
    />
  </div>
);

const HeadingProperties: React.FC<{ block: any; updateBlock: Function }> = ({ block, updateBlock }) => (
  <>
    <div className="property-group">
      <label>Heading Text</label>
      <input
        type="text"
        value={block.text}
        onChange={(e) => updateBlock(block.id, { text: e.target.value })}
      />
    </div>
    <div className="property-group">
      <label>Heading Type</label>
      <select value={block.type} onChange={(e) => updateBlock(block.id, { type: e.target.value })}>
        <option value="h1">H1</option>
        <option value="h2">H2</option>
        <option value="h3">H3</option>
        <option value="h4">H4</option>
        <option value="h5">H5</option>
        <option value="h6">H6</option>
      </select>
    </div>
  </>
);

const ImageProperties: React.FC<{ block: any; updateBlock: Function }> = ({ block, updateBlock }) => (
  <>
    <div className="property-group">
      <label>Image URL</label>
      <input
        type="url"
        value={block.src}
        onChange={(e) => updateBlock(block.id, { src: e.target.value })}
      />
    </div>
    <div className="property-group">
      <label>Alt Text</label>
      <input
        type="text"
        value={block.alt}
        onChange={(e) => updateBlock(block.id, { alt: e.target.value })}
      />
    </div>
    <div className="property-group">
      <label>Link URL (optional)</label>
      <input
        type="url"
        value={block.linkURL || ''}
        onChange={(e) => updateBlock(block.id, { linkURL: e.target.value, type: e.target.value ? 'link' : 'normal' })}
      />
    </div>
  </>
);

const ButtonProperties: React.FC<{ block: any; updateBlock: Function }> = ({ block, updateBlock }) => (
  <>
    <div className="property-group">
      <label>Button Text</label>
      <input
        type="text"
        value={block.text}
        onChange={(e) => updateBlock(block.id, { text: e.target.value })}
      />
    </div>
    <div className="property-group">
      <label>Button Link</label>
      <input
        type="url"
        value={block.linkURL}
        onChange={(e) => updateBlock(block.id, { linkURL: e.target.value })}
      />
    </div>
  </>
);

const SpacerProperties: React.FC<{ block: any; updateBlock: Function }> = ({ block, updateBlock }) => (
  <div className="property-group">
    <label>Height (px)</label>
    <input
      type="number"
      value={block.height}
      onChange={(e) => updateBlock(block.id, { height: parseInt(e.target.value) || 20 })}
    />
  </div>
);

const ColumnProperties: React.FC<{ block: any }> = ({ block }) => (
  <div className="property-group">
    <label>Column Type</label>
    <p>{block.type}</p>
    <p className="help-text">Column layout cannot be changed after creation</p>
  </div>
);

const StyleProperties: React.FC<{ block: EmailBlock; updateBlock: Function }> = ({ block, updateBlock }) => {
  const styles = block.styles?.desktop || {};

  const updateStyle = (key: string, value: string | number) => {
    const newStyles = {
      ...block.styles,
      desktop: {
        ...block.styles.desktop,
        [key]: value,
      },
    };
    updateBlock(block.id, { styles: newStyles });
  };

  return (
    <>
      <h4 className="properties-subsection-title">Styling</h4>

      {block.key !== 'divider' && block.key !== 'spacer' && (
        <>
          <div className="property-group">
            <label>Font Size</label>
            <input
              type="number"
              value={styles.fontSize || 14}
              onChange={(e) => updateStyle('fontSize', parseInt(e.target.value) || 14)}
            />
          </div>

          <div className="property-group">
            <label>Color</label>
            <input
              type="color"
              value={styles.color || '#000000'}
              onChange={(e) => updateStyle('color', e.target.value)}
            />
          </div>

          {block.key !== 'image' && (
            <div className="property-group">
              <label>Text Align</label>
              <select
                value={styles.textAlign || 'left'}
                onChange={(e) => updateStyle('textAlign', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
          )}
        </>
      )}

      {block.key === 'button' && (
        <div className="property-group">
          <label>Background Color</label>
          <input
            type="color"
            value={styles.backgroundColor || '#171717'}
            onChange={(e) => updateStyle('backgroundColor', e.target.value)}
          />
        </div>
      )}

      <div className="property-row">
        <div className="property-group">
          <label>Padding Top</label>
          <input
            type="number"
            value={styles.paddingTop || 0}
            onChange={(e) => updateStyle('paddingTop', parseInt(e.target.value) || 0)}
          />
        </div>
        <div className="property-group">
          <label>Padding Bottom</label>
          <input
            type="number"
            value={styles.paddingBottom || 0}
            onChange={(e) => updateStyle('paddingBottom', parseInt(e.target.value) || 0)}
          />
        </div>
      </div>

      <div className="property-row">
        <div className="property-group">
          <label>Padding Left</label>
          <input
            type="number"
            value={styles.paddingLeft || 0}
            onChange={(e) => updateStyle('paddingLeft', parseInt(e.target.value) || 0)}
          />
        </div>
        <div className="property-group">
          <label>Padding Right</label>
          <input
            type="number"
            value={styles.paddingRight || 0}
            onChange={(e) => updateStyle('paddingRight', parseInt(e.target.value) || 0)}
          />
        </div>
      </div>
    </>
  );
};
