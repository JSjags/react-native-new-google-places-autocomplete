#!/bin/bash

echo "🚀 Publishing react-native-new-google-places-autocomplete..."

# Check if we're logged in to npm
echo "📋 Checking npm login status..."
npm whoami || {
    echo "❌ Not logged in to npm. Please run 'npm login' first."
    exit 1
}

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Run tests
echo "🧪 Running tests..."
npm test

# Build the package
echo "🔨 Building package..."
npm run build

# Check if build was successful
if [ ! -d "dist" ]; then
    echo "❌ Build failed - dist directory not found"
    exit 1
fi

# Dry run to see what will be published
echo "📋 Checking package contents..."
npm pack --dry-run

# Ask for confirmation
echo ""
read -p "✅ Ready to publish? (y/n): " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Publishing cancelled"
    exit 1
fi

# Publish the package
echo "🚀 Publishing to npm..."
npm publish

echo "✅ Package published successfully!"
echo "📦 Package: react-native-new-google-places-autocomplete"
echo "🔗 Install with: npm install react-native-new-google-places-autocomplete" 