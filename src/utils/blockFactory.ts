import {
  TextBlock,
  HeadingBlock,
  ImageBlock,
  ButtonBlock,
  DividerBlock,
  SpacerBlock,
  ContentBlock,
  ColumnBlock,
  EmailBlock,
} from '../types';
import {
  DEFAULT_TEXT_STYLES,
  DEFAULT_HEADING_STYLES,
  DEFAULT_IMAGE_STYLES,
  DEFAULT_IMAGE_CONTENT_STYLES,
  DEFAULT_BUTTON_STYLES,
  DEFAULT_BUTTON_CONTENT_STYLES,
  DEFAULT_DIVIDER_STYLES,
  DEFAULT_DIVIDER_CONTENT_STYLES,
  DEFAULT_SPACER_STYLES,
  DEFAULT_CONTENT_STYLES,
  DEFAULT_CONTENT_CONTENT_STYLES,
  DEFAULT_COLUMN_STYLES,
  DEFAULT_COLUMN_CONTENT_STYLES,
} from '../constants/blockDefaults';

let blockCounter = 0;

const generateId = (): string => {
  return `block-${Date.now()}-${blockCounter++}`;
};

export const createTextBlock = (text: string = 'Enter your text here'): TextBlock => ({
  id: generateId(),
  name: 'Text',
  key: 'text',
  text,
  styles: DEFAULT_TEXT_STYLES,
});

export const createHeadingBlock = (
  text: string = 'Heading',
  type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' = 'h2'
): HeadingBlock => ({
  id: generateId(),
  name: 'Heading',
  key: 'heading',
  text,
  type,
  styles: DEFAULT_HEADING_STYLES,
});

export const createImageBlock = (src: string = 'https://via.placeholder.com/600x400'): ImageBlock => ({
  id: generateId(),
  name: 'Image',
  key: 'image',
  src,
  alt: 'Image',
  type: 'normal',
  linkURL: '',
  styles: DEFAULT_IMAGE_STYLES,
  contentStyles: DEFAULT_IMAGE_CONTENT_STYLES,
});

export const createButtonBlock = (text: string = 'Click Me', linkURL: string = '#'): ButtonBlock => ({
  id: generateId(),
  name: 'Button',
  key: 'button',
  text,
  type: 'link',
  linkURL,
  styles: DEFAULT_BUTTON_STYLES,
  contentStyles: DEFAULT_BUTTON_CONTENT_STYLES,
});

export const createDividerBlock = (): DividerBlock => ({
  id: generateId(),
  name: 'Divider',
  key: 'divider',
  styles: DEFAULT_DIVIDER_STYLES,
  contentStyles: DEFAULT_DIVIDER_CONTENT_STYLES,
});

export const createSpacerBlock = (height: number = 20): SpacerBlock => ({
  id: generateId(),
  name: 'Spacer',
  key: 'spacer',
  height,
  styles: DEFAULT_SPACER_STYLES,
});

export const createContentBlock = (width: string = '100%', children: EmailBlock[] = []): ContentBlock => ({
  id: generateId(),
  name: 'Container',
  key: 'content',
  width,
  children,
  styles: DEFAULT_CONTENT_STYLES,
  contentStyles: DEFAULT_CONTENT_CONTENT_STYLES,
});

export const createColumnBlock = (
  type: 'full' | '1-1' | '1-2' | '2-1' | '1-1-1' = 'full',
  children: ContentBlock[] = []
): ColumnBlock => {
  const columns = type === 'full' ? 1 : type === '1-1' ? 2 : type === '1-1-1' ? 3 : 2;

  let defaultChildren = children;
  if (children.length === 0) {
    if (type === 'full') {
      defaultChildren = [createContentBlock('100%', [])];
    } else if (type === '1-1') {
      defaultChildren = [createContentBlock('50%', []), createContentBlock('50%', [])];
    } else if (type === '1-2') {
      defaultChildren = [createContentBlock('33.33%', []), createContentBlock('66.67%', [])];
    } else if (type === '2-1') {
      defaultChildren = [createContentBlock('66.67%', []), createContentBlock('33.33%', [])];
    } else if (type === '1-1-1') {
      defaultChildren = [
        createContentBlock('33.33%', []),
        createContentBlock('33.33%', []),
        createContentBlock('33.33%', []),
      ];
    }
  }

  return {
    id: generateId(),
    name: 'Row',
    key: 'column',
    type,
    columns,
    children: defaultChildren,
    styles: DEFAULT_COLUMN_STYLES,
    contentStyles: DEFAULT_COLUMN_CONTENT_STYLES,
  };
};
