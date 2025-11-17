import { ColumnBlock, ContentBlock, EmailBlock } from '../types';
import { stylesToCss } from './styleConverter';

/**
 * Exports email blocks to HTML
 */
export const exportToHtml = (blocks: ColumnBlock[]): string => {
  const bodyHtml = blocks.map(renderColumnBlock).join('\n');

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <title>Email Template</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: Arial, sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    table {
      border-collapse: collapse;
    }
    img {
      border: 0;
      outline: none;
      text-decoration: none;
      display: block;
    }
    a {
      text-decoration: none;
    }
  </style>
</head>
<body style="margin: 0; padding: 0;">
  <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color: #f3f4f6;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" role="presentation" style="max-width: 600px; width: 100%;">
          ${bodyHtml}
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim();
};

const renderColumnBlock = (column: ColumnBlock): string => {
  const columnStyles = stylesToCss(column.styles?.desktop || {});
  const contentBg = column.contentStyles?.desktop?.backgroundColor || 'transparent';

  const children = column.children.map((content) => renderContentBlock(content, column.type)).join('\n');

  return `
  <tr>
    <td style="${columnStyles}">
      <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color: ${contentBg};">
        <tr>
          ${children}
        </tr>
      </table>
    </td>
  </tr>
  `;
};

const renderContentBlock = (content: ContentBlock, columnType: string): string => {
  const width = content.width || '100%';
  const contentStyles = stylesToCss(content.styles?.desktop || {});
  const innerBg = content.contentStyles?.desktop?.backgroundColor || 'transparent';

  const children = content.children.map(renderEmailBlock).join('\n');

  return `
  <td width="${width}" valign="top" style="${contentStyles}">
    <table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background-color: ${innerBg};">
      ${children}
    </table>
  </td>
  `;
};

const renderEmailBlock = (block: EmailBlock): string => {
  switch (block.key) {
    case 'text':
      return renderTextBlock(block);
    case 'heading':
      return renderHeadingBlock(block);
    case 'image':
      return renderImageBlock(block);
    case 'button':
      return renderButtonBlock(block);
    case 'divider':
      return renderDividerBlock(block);
    case 'spacer':
      return renderSpacerBlock(block);
    default:
      return '';
  }
};

const renderTextBlock = (block: any): string => {
  const styles = stylesToCss(block.styles?.desktop || {});

  return `
  <tr>
    <td style="${styles}">
      ${block.text}
    </td>
  </tr>
  `;
};

const renderHeadingBlock = (block: any): string => {
  const styles = stylesToCss(block.styles?.desktop || {});
  const tag = block.type || 'h2';

  return `
  <tr>
    <td style="${styles}">
      <${tag} style="margin: 0; padding: 0;">
        ${block.text}
      </${tag}>
    </td>
  </tr>
  `;
};

const renderImageBlock = (block: any): string => {
  const contentStyles = stylesToCss(block.contentStyles?.desktop || {});
  const imgStyles = stylesToCss(block.styles?.desktop || {});

  const img = `<img src="${block.src}" alt="${block.alt}" style="${imgStyles}">`;

  const content = block.type === 'link' && block.linkURL
    ? `<a href="${block.linkURL}" target="_blank">${img}</a>`
    : img;

  return `
  <tr>
    <td style="${contentStyles}">
      ${content}
    </td>
  </tr>
  `;
};

const renderButtonBlock = (block: any): string => {
  const contentStyles = stylesToCss(block.contentStyles?.desktop || {});
  const buttonStyles = stylesToCss(block.styles?.desktop || {});

  return `
  <tr>
    <td style="${contentStyles}">
      <a href="${block.linkURL}" target="_blank" style="${buttonStyles}">
        ${block.text}
      </a>
    </td>
  </tr>
  `;
};

const renderDividerBlock = (block: any): string => {
  const contentStyles = stylesToCss(block.contentStyles?.desktop || {});
  const dividerStyles = stylesToCss(block.styles?.desktop || {});

  return `
  <tr>
    <td style="${contentStyles}">
      <div style="${dividerStyles}"></div>
    </td>
  </tr>
  `;
};

const renderSpacerBlock = (block: any): string => {
  const height = block.height || 20;

  return `
  <tr>
    <td style="height: ${height}px; line-height: ${height}px; font-size: ${height}px;">
      &nbsp;
    </td>
  </tr>
  `;
};
