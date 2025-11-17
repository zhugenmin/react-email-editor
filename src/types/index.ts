export interface EmailBuilderTheme {
  primary: string;
  secondary: string;
  accent?: string;
}

export interface BlockStyles {
  desktop: {
    [key: string]: string | number;
  };
  mobile: {
    [key: string]: string | number;
  };
}

export interface StyleConfig {
  className: string;
  desktop: string;
  mobile: string;
}

export type BlockType = 'text' | 'heading' | 'image' | 'button' | 'divider' | 'spacer' | 'column' | 'content';

export interface BaseBlock {
  id: string;
  name: string;
  key: BlockType;
  styles: BlockStyles;
  styleConfig?: StyleConfig;
  contentStyles?: BlockStyles;
  contentStyleConfig?: StyleConfig;
}

export interface TextBlock extends BaseBlock {
  key: 'text';
  text: string;
}

export interface HeadingBlock extends BaseBlock {
  key: 'heading';
  text: string;
  type: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export interface ImageBlock extends BaseBlock {
  key: 'image';
  src: string;
  alt: string;
  type: 'link' | 'normal';
  linkURL?: string;
}

export interface ButtonBlock extends BaseBlock {
  key: 'button';
  text: string;
  type: 'link';
  linkURL: string;
}

export interface DividerBlock extends BaseBlock {
  key: 'divider';
}

export interface SpacerBlock extends BaseBlock {
  key: 'spacer';
  height: number;
}

export interface ContentBlock extends BaseBlock {
  key: 'content';
  width: string;
  children: EmailBlock[];
}

export interface ColumnBlock extends BaseBlock {
  key: 'column';
  type: 'full' | '1-1' | '1-2' | '2-1' | '1-1-1';
  columns?: number;
  children: ContentBlock[];
}

export type EmailBlock =
  | TextBlock
  | HeadingBlock
  | ImageBlock
  | ButtonBlock
  | DividerBlock
  | SpacerBlock
  | ContentBlock
  | ColumnBlock;

export interface EmailBuilderProps {
  templateName?: string;
  onTemplateNameChange?: (name: string) => void;
  onSave?: (data: EmailTemplateData) => void | Promise<void>;
  onBack?: () => void;
  theme?: EmailBuilderTheme;
  defaultBlocks?: ColumnBlock[];
  showHeader?: boolean;
  className?: string;
  isLoading?: boolean;
}

export interface EmailTemplateData {
  html: string;
  design: ColumnBlock[];
  templateName?: string;
}

export interface UnsavedChangesDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  onDiscard: () => void;
  isSaving?: boolean;
}

export interface BlockToolbarProps {
  blockId: string;
  onDelete: () => void;
  onDuplicate: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}
