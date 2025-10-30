#!/bin/bash

echo "🏥 SaluLink Chronic Treatment App - Setup Script"
echo "================================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "   Download from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed successfully"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  Creating .env.local file..."
    cp .env.example .env.local
    echo "✅ .env.local created from .env.example"
    echo ""
    echo "📝 IMPORTANT: Please add your Hugging Face API token to .env.local"
    echo "   Get your token from: https://huggingface.co/settings/tokens"
    echo ""
else
    echo "✅ .env.local already exists"
    echo ""
fi

# Check if CSV files are in public directory
echo "🔍 Checking for CSV files..."
if [ ! -f "public/Cardiovascular and Endocrine Conditions.csv" ]; then
    echo "❌ CSV files missing in public directory"
    exit 1
fi

echo "✅ CSV files found"
echo ""

echo "================================================"
echo "🎉 Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser"
echo "================================================"

