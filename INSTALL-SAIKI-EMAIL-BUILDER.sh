#!/bin/bash

echo "🚀 Saiki Email Builder - Installation Script"
echo "=============================================="
echo ""

# Check if we're in the right directory
if [ ! -f "tsup.config.ts" ]; then
    echo "❌ Error: tsup.config.ts not found. Are you in the right directory?"
    exit 1
fi

echo "📍 Current directory: $(pwd)"
echo ""

# Step 1: Install dependencies
echo "📦 Step 1: Installing dependencies..."
echo "Running: pnpm install (or npm install if pnpm not available)"
echo ""

if command -v pnpm &> /dev/null; then
    pnpm install
elif command -v npm &> /dev/null; then
    npm install
else
    echo "❌ Error: Neither pnpm nor npm found. Please install Node.js first."
    exit 1
fi

echo ""
echo "✅ Dependencies installed!"
echo ""

# Step 2: Build
echo "🔨 Step 2: Building the package..."
echo "Running: pnpm build (or npm run build)"
echo ""

if command -v pnpm &> /dev/null; then
    pnpm build
else
    npm run build
fi

echo ""
echo "✅ Build complete!"
echo ""

# Summary
echo "================================================"
echo "✅ Saiki Email Builder is ready!"
echo "================================================"
echo ""
echo "📂 All files are in: $(pwd)"
echo ""
echo "📝 Next steps:"
echo "   1. Check SAIKI-EMAIL-BUILDER-FILES.md for file structure"
echo "   2. Read SAIKI-EMAIL-BUILDER-README.md for usage"
echo "   3. Import from: ./src/saiki-email-builder-index"
echo ""
echo "💡 Quick start:"
echo "   import { EmailBuilder } from './src/saiki-email-builder-index';"
echo "   import './src/styles/index.css';"
echo ""
echo "🎉 Happy building!"
