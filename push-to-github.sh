#!/bin/bash

# Script to push both branches to GitHub
# Make sure to create the repository on GitHub first: https://github.com/Naimur444/php-hot-reload-server

echo "🚀 Pushing PHP Hot Reload Server to GitHub..."

# Add remote origin (replace with your actual GitHub repository URL)
echo "📡 Adding remote origin..."
git remote add origin https://github.com/Naimur444/php-hot-reload-server.git

# Push dev branch (with documentation)
echo "📚 Pushing dev branch (with documentation)..."
git push -u origin dev

# Push master branch (clean production version)
echo "🎯 Pushing master branch (production version)..."
git push -u origin master

# Set master as default branch
echo "🔧 Setting master as default branch..."
git checkout master

echo "✅ Done! Both branches pushed to GitHub:"
echo "   - dev branch: Contains all development documentation"
echo "   - master branch: Clean production version for publishing"
echo ""
echo "🌐 Repository: https://github.com/Naimur444/php-hot-reload-server"
echo "📋 Next steps:"
echo "   1. Create the repository on GitHub if not already done"
echo "   2. Run this script: bash push-to-github.sh"
echo "   3. Set master as default branch on GitHub"
echo "   4. Add your extension icon and screenshots"
echo "   5. Publish to VSCode Marketplace"
