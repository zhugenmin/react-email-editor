# Quick Start Guide

## Installation

```bash
cd /home/user/saiki-email-builder
pnpm install
```

## Build the Package

```bash
pnpm build
```

This creates the `dist/` folder with:
- Compiled JavaScript (CommonJS and ESM)
- TypeScript declarations
- Minified CSS

## Create GitHub Repository

1. Go to https://github.com/new
2. Create a repository named `saiki-email-builder`
3. Don't initialize with README (we already have one)
4. Then run:

```bash
cd /home/user/saiki-email-builder
git remote add origin https://github.com/Said-Alisic/saiki-email-builder.git
git branch -M main
git push -u origin main
```

## Publish to npm

```bash
# Login to npm
npm login

# Publish
npm publish
```

## Use in Your Projects

After publishing:

```bash
pnpm install saiki-email-builder
```

### Basic Example

```tsx
import { EmailBuilder } from 'saiki-email-builder';
import 'saiki-email-builder/styles.css';

function App() {
  return (
    <div style={{ height: '100vh' }}>
      <EmailBuilder
        templateName="My Email"
        onSave={async (data) => {
          console.log('Saving:', data);
          // Save data.html, data.design, data.templateName
        }}
        onBack={() => window.history.back()}
        theme={{
          primary: '#171717',
          secondary: '#f3f4f6',
          accent: '#3b82f6'
        }}
      />
    </div>
  );
}
```

## Key Features

✅ **Custom-built** - No third-party email editor libraries
✅ **Drag & drop** - Built with @dnd-kit
✅ **Content blocks** - Text, Heading, Image, Button, Divider, Spacer
✅ **Layout blocks** - 1, 2, and 3 column rows
✅ **Properties panel** - Edit block properties in real-time
✅ **HTML export** - Generate production-ready email HTML
✅ **Theme support** - Custom colors
✅ **Unsaved changes detection** - Prevents data loss
✅ **TypeScript** - Full type safety

## Testing Locally

Before publishing, test it locally:

```bash
# In saiki-email-builder directory
pnpm build
pnpm pack

# This creates saiki-email-builder-1.0.0.tgz
# In your test project:
pnpm install /home/user/saiki-email-builder/saiki-email-builder-1.0.0.tgz
```

## Project Location

All files are in: `/home/user/saiki-email-builder/`

## Documentation

- `README.md` - Complete documentation
- `QUICKSTART.md` - This file
- `CONTRIBUTING.md` - Contribution guidelines
