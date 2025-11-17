import { BlockStyles } from '../types';

/**
 * Converts a style object to inline CSS string
 */
export const stylesToCss = (styles: { [key: string]: string | number }): string => {
  return Object.entries(styles)
    .map(([key, value]) => {
      // Convert camelCase to kebab-case
      const cssKey = key.replace(/([A-Z])/g, '-$1').toLowerCase();
      // Add 'px' unit to numeric values (except for some properties)
      const cssValue = typeof value === 'number' && !['fontWeight', 'lineHeight', 'opacity', 'zIndex'].includes(key)
        ? `${value}px`
        : value;
      return `${cssKey}:${cssValue}`;
    })
    .join(';');
};

/**
 * Merges desktop and mobile styles
 */
export const mergeStyles = (styles: BlockStyles, isMobile: boolean = false): string => {
  const desktopCss = stylesToCss(styles.desktop || {});
  const mobileCss = styles.mobile && Object.keys(styles.mobile).length > 0
    ? stylesToCss(styles.mobile)
    : '';

  if (isMobile && mobileCss) {
    return mobileCss;
  }

  return desktopCss;
};

/**
 * Gets inline style object from BlockStyles
 */
export const getInlineStyles = (styles: BlockStyles): React.CSSProperties => {
  const result: React.CSSProperties = {};

  Object.entries(styles.desktop || {}).forEach(([key, value]) => {
    result[key as keyof React.CSSProperties] = value as any;
  });

  return result;
};
