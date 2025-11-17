# Saiki Email Builder

A fully custom drag-and-drop email template builder for React and Next.js. Built from scratch with React, TypeScript, and dnd-kit—no third-party email editor libraries.

## Features

✅ **Custom-Built from Scratch** - No external email editor dependencies
✅ **Drag & Drop Interface** - Powered by @dnd-kit for smooth interactions
✅ **Rich Content Blocks** - Text, Heading, Image, Button, Divider, and Spacer
✅ **Flexible Layouts** - Full-width, 2-column, and 3-column rows
✅ **Visual Editor** - Real-time WYSIWYG editing with properties panel
✅ **Custom Theming** - Easily customize colors with primary, secondary, and accent
✅ **HTML Export** - Generate production-ready email HTML
✅ **Unsaved Changes Detection** - Prevents accidental data loss
✅ **TypeScript Support** - Full type definitions included
✅ **Minimal Design** - Clean, modern interface inspired by saiki-coaching-platform
✅ **React & Next.js Compatible** - Works in both environments

## Installation

Using pnpm (recommended):

```bash
pnpm install saiki-email-builder
```

Using npm:

```bash
npm install saiki-email-builder
```

Using yarn:

```bash
yarn add saiki-email-builder
```

## Quick Start

### 1. Import the component and styles

```tsx
import { EmailBuilder } from 'saiki-email-builder';
import 'saiki-email-builder/styles.css';
```

### 2. Basic Usage

```tsx
import React from 'react';
import { EmailBuilder, EmailTemplateData } from 'saiki-email-builder';
import 'saiki-email-builder/styles.css';

function MyEmailEditor() {
  const handleSave = async (data: EmailTemplateData) => {
    console.log('Saving template:', data);
    // data.html - The generated HTML email
    // data.design - The JSON structure
    // data.templateName - The template name

    // Save to your API
    await fetch('/api/templates', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div style={{ height: '100vh' }}>
      <EmailBuilder
        templateName="My Email Template"
        onSave={handleSave}
        onBack={handleBack}
      />
    </div>
  );
}
```

### 3. With Custom Theme

```tsx
import { EmailBuilder, EmailBuilderTheme } from 'saiki-email-builder';
import 'saiki-email-builder/styles.css';

function MyEmailEditor() {
  const theme: EmailBuilderTheme = {
    primary: '#171717',
    secondary: '#f3f4f6',
    accent: '#3b82f6',
  };

  return (
    <div style={{ height: '100vh' }}>
      <EmailBuilder
        theme={theme}
        templateName="Marketing Campaign"
        onSave={async (data) => {
          await saveToDatabase(data);
        }}
        onBack={() => router.push('/templates')}
      />
    </div>
  );
}
```

## API Reference

### EmailBuilder Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `templateName` | `string` | `''` | The name of the email template |
| `onTemplateNameChange` | `(name: string) => void` | - | Callback when template name changes |
| `onSave` | `(data: EmailTemplateData) => void \| Promise<void>` | - | Callback when Save button is clicked |
| `onBack` | `() => void` | - | Callback when Back button is clicked |
| `theme` | `EmailBuilderTheme` | - | Custom color theme |
| `defaultBlocks` | `ColumnBlock[]` | `[]` | Initial email structure to load |
| `showHeader` | `boolean` | `true` | Whether to show the save/back header |
| `className` | `string` | `''` | Additional CSS classes |

### EmailBuilderTheme

```typescript
interface EmailBuilderTheme {
  primary: string;    // Primary color (buttons, selection)
  secondary: string;  // Secondary color (backgrounds)
  accent?: string;    // Optional accent color
}
```

### EmailTemplateData

```typescript
interface EmailTemplateData {
  html: string;          // Exported HTML of the email
  design: ColumnBlock[]; // JSON design structure
  templateName?: string; // Name of the template
}
```

## Building Blocks

### Content Blocks

- **Text** - Rich text content with formatting
- **Heading** - H1-H6 headings
- **Image** - Images with optional links
- **Button** - Call-to-action buttons
- **Divider** - Horizontal dividers
- **Spacer** - Vertical spacing control

### Layout Blocks

- **1 Column** - Full-width row
- **2 Columns** - 50/50 split
- **3 Columns** - Equal thirds

## Usage Examples

### Next.js App Router

```tsx
'use client';

import { useState } from 'react';
import { EmailBuilder } from 'saiki-email-builder';
import 'saiki-email-builder/styles.css';
import { useRouter } from 'next/navigation';

export default function EmailEditorPage() {
  const router = useRouter();
  const [templateName, setTemplateName] = useState('New Template');

  const handleSave = async (data) => {
    const response = await fetch('/api/email-templates', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    if (response.ok) {
      router.push('/templates');
    }
  };

  return (
    <div className="h-screen">
      <EmailBuilder
        templateName={templateName}
        onTemplateNameChange={setTemplateName}
        onSave={handleSave}
        onBack={() => router.push('/templates')}
        theme={{
          primary: '#000000',
          secondary: '#f5f5f5',
          accent: '#0070f3',
        }}
      />
    </div>
  );
}
```

### React with React Router

```tsx
import { EmailBuilder } from 'saiki-email-builder';
import 'saiki-email-builder/styles.css';
import { useNavigate } from 'react-router-dom';

function EmailEditorPage() {
  const navigate = useNavigate();

  return (
    <div style={{ height: '100vh' }}>
      <EmailBuilder
        onSave={async (data) => {
          await saveEmailTemplate(data);
          navigate('/templates');
        }}
        onBack={() => navigate(-1)}
      />
    </div>
  );
}
```

### Loading Existing Template

```tsx
import { useEffect, useState } from 'react';
import { EmailBuilder, ColumnBlock } from 'saiki-email-builder';
import 'saiki-email-builder/styles.css';

function EditTemplate({ templateId }) {
  const [template, setTemplate] = useState(null);

  useEffect(() => {
    fetch(`/api/templates/${templateId}`)
      .then(res => res.json())
      .then(setTemplate);
  }, [templateId]);

  if (!template) return <div>Loading...</div>;

  return (
    <div style={{ height: '100vh' }}>
      <EmailBuilder
        templateName={template.name}
        defaultBlocks={template.design}
        onSave={async (data) => {
          await fetch(`/api/templates/${templateId}`, {
            method: 'PUT',
            body: JSON.stringify(data),
          });
        }}
        onBack={() => window.history.back()}
      />
    </div>
  );
}
```

## How It Works

### Architecture

1. **EmailBuilder** - Main component that orchestrates the builder
2. **EmailBuilderContext** - State management using React Context
3. **BlocksPanel** - Sidebar with draggable content and layout blocks
4. **Canvas** - Central editing area with dnd-kit drag-and-drop
5. **PropertiesPanel** - Right sidebar for editing block properties
6. **Header** - Top bar with template name, save, back, and export buttons

### Block Structure

Each email is composed of **Columns** (rows) containing **Content** (containers) with **Blocks** (content):

```
Column (Row)
  └── Content (Container)
        ├── Text Block
        ├── Image Block
        ├── Button Block
        └── ...more blocks
```

### Styling

The package includes comprehensive CSS based on saiki-coaching-platform. Colors can be customized via CSS variables:

```css
:root {
  --primary-color: #171717;
  --secondary-color: #f3f4f6;
  --accent-color: #3b82f6;
  --border-color: #e5e7eb;
  --background: #ffffff;
  --foreground: #171717;
}
```

These variables are automatically set when you use the `theme` prop.

## Advanced Features

### Programmatic Block Creation

```tsx
import {
  createTextBlock,
  createImageBlock,
  createButtonBlock,
  createColumnBlock,
  createContentBlock,
} from 'saiki-email-builder';

// Create a custom email structure
const customBlocks = [
  createColumnBlock('full', [
    createContentBlock('100%', [
      createTextBlock('Welcome to our newsletter!'),
      createImageBlock('https://example.com/banner.jpg'),
      createButtonBlock('Read More', 'https://example.com'),
    ]),
  ]),
];
```

### HTML Export

```tsx
import { exportToHtml } from 'saiki-email-builder';

const html = exportToHtml(blocks);
// Returns production-ready email HTML with inline styles
```

### Hiding the Header

```tsx
<EmailBuilder
  showHeader={false}
  // ... other props
/>
```

## Technical Details

### Built With

- **React 18+** - UI library
- **TypeScript** - Type safety
- **@dnd-kit** - Drag and drop functionality
- **Tailwind CSS** - Utility-first CSS
- **tsup** - Fast TypeScript bundler

### No External Email Editor Libraries

Unlike other solutions, saiki-email-builder is built entirely from scratch without dependencies on:
- ❌ @editex/react-email-editor
- ❌ easy-email-editor
- ❌ GrapesJS
- ❌ unlayer
- ❌ stripo

This gives you full control and reduces bundle size.

### Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Project Structure

```
saiki-email-builder/
├── src/
│   ├── components/
│   │   ├── blocks/
│   │   │   └── BlockRenderer.tsx
│   │   ├── BlocksPanel.tsx
│   │   ├── Canvas.tsx
│   │   ├── ColumnRenderer.tsx
│   │   ├── EmailBuilder.tsx
│   │   ├── Header.tsx
│   │   ├── PropertiesPanel.tsx
│   │   └── UnsavedChangesDialog.tsx
│   ├── contexts/
│   │   └── EmailBuilderContext.tsx
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── blockFactory.ts
│   │   ├── htmlExporter.ts
│   │   └── styleConverter.ts
│   ├── constants/
│   │   └── blockDefaults.ts
│   ├── styles/
│   │   └── index.css
│   └── index.ts
├── dist/                    # Build output
└── package.json
```

### Building from Source

```bash
# Clone the repository
git clone https://github.com/Said-Alisic/saiki-email-builder.git
cd saiki-email-builder

# Install dependencies
pnpm install

# Build
pnpm build

# Development mode
pnpm dev
```

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Author

Said Alisic

## Support

For issues and questions, please open an issue on the [GitHub repository](https://github.com/Said-Alisic/saiki-email-builder).

## Acknowledgments

Inspired by the UI/UX of react-email-editor but built completely from scratch with custom logic and implementation.
