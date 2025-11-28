#!/bin/bash
# Quick Start Script for Museo Virtual

echo "🎨 Museo Virtual - Memory Optimized Virtual Museum App"
echo "=================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install --legacy-peer-deps
    echo "✅ Dependencies installed"
    echo ""
fi

# Start the development server
echo "🚀 Starting development server..."
echo ""
echo "Press 'd' to open DevTools"
echo "Press 'a' to run on Android"
echo "Press 'i' to run on iOS"
echo "Press 'w' to run on web"
echo "Press 'q' to quit"
echo ""

npm start
