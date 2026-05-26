#!/bin/bash

# Portfolio Setup Script

echo "🚀 Setting up Premium 3D Portfolio..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"

# Install dependencies
echo ""
echo "📦 Installing dependencies..."
npm install

# Create necessary directories
echo ""
echo "📁 Creating directory structure..."
mkdir -p app components lib hooks types public/assets

# Build the project
echo ""
echo "🔨 Building project..."
npm run build

echo ""
echo "✨ Setup complete!"
echo ""
echo "🎉 To start development server, run:"
echo "   npm run dev"
echo ""
echo "🌐 Open http://localhost:3000 in your browser"
echo ""
