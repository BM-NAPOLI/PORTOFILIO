#!/bin/bash

# ====================================================
# PREMIUM 3D PORTFOLIO - INSTALLATION VERIFICATION
# ====================================================

echo "🔍 Verifying Premium 3D Portfolio Installation..."
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "✅ Node.js installed: $NODE_VERSION"
else
    echo "❌ Node.js not found. Please install Node.js 18+"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "✅ npm installed: $NPM_VERSION"
else
    echo "❌ npm not found"
    exit 1
fi

echo ""
echo "📂 Checking project files..."
echo ""

# Required files
FILES=(
    "package.json"
    "next.config.js"
    "tsconfig.json"
    "tailwind.config.js"
    "postcss.config.js"
    "portfolio.config.ts"
    "page.tsx"
    "layout.tsx"
    "globals.css"
    "Hero.tsx"
    "About.tsx"
    "Projects.tsx"
    "Experience.tsx"
    "Terminal.tsx"
    "Contact.tsx"
    "Footer.tsx"
    "Navigation.tsx"
    "LoadingScreen.tsx"
    "MouseGlow.tsx"
)

MISSING=0
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file"
    else
        echo "❌ $file (MISSING)"
        MISSING=$((MISSING+1))
    fi
done

echo ""
if [ $MISSING -eq 0 ]; then
    echo "✅ All required files found!"
else
    echo "⚠️  $MISSING files missing"
fi

echo ""
echo "📦 Next steps:"
echo "1. Run: npm install"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:3000"
echo ""
echo "✨ Portfolio will start loading with animations!"
