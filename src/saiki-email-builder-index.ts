// Main component export
export { EmailBuilder } from './components/EmailBuilder';

// Type exports
export type {
  EmailBuilderTheme,
  EmailBuilderProps,
  EmailTemplateData,
  BlockType,
  EmailBlock,
  TextBlock,
  HeadingBlock,
  ImageBlock,
  ButtonBlock,
  DividerBlock,
  SpacerBlock,
  ContentBlock,
  ColumnBlock,
  BlockStyles,
} from './types';

// Utility exports
export { exportToHtml } from './utils/htmlExporter';
export { stylesToCss, mergeStyles } from './utils/styleConverter';
export {
  createTextBlock,
  createHeadingBlock,
  createImageBlock,
  createButtonBlock,
  createDividerBlock,
  createSpacerBlock,
  createContentBlock,
  createColumnBlock,
} from './utils/blockFactory';
