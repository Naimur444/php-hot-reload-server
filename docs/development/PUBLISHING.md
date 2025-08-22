# Publishing Guide - PHP Hot Reload Server Extension

This guide explains how to publish the PHP Hot Reload Server extension to the VSCode Marketplace.

## Prerequisites

Before publishing, ensure you have:
- **Node.js** and **npm** installed
- **VSCE** (Visual Studio Code Extension Manager) installed globally
- **Publisher account** on Visual Studio Marketplace
- **Personal Access Token** from Azure DevOps

## Setup Publisher Account

### 1. Create Azure DevOps Account
1. Go to [Azure DevOps](https://dev.azure.com)
2. Sign in with Microsoft account
3. Create a new organization if needed

### 2. Generate Personal Access Token
1. Go to User Settings → Personal Access Tokens
2. Click "New Token"
3. Set name: "VSCode Extension Publishing"
4. Set expiration as needed
5. Select scopes: **Marketplace (Manage)**
6. Click "Create" and **save the token securely**

### 3. Create Publisher Profile
1. Go to [Visual Studio Marketplace Publisher Management](https://marketplace.visualstudio.com/manage)
2. Sign in with the same Microsoft account
3. Create new publisher:
   - **Publisher ID**: `naimur-rahman`
   - **Display Name**: `Naimur Rahman`
   - **Description**: `VSCode extensions for web development`

## Required Assets

### 1. Extension Icon
- **Location**: `images/icon.png`
- **Size**: 128x128 pixels (PNG format)
- **Design**: Should represent PHP and hot reload concept
- **Style**: Clean, professional, recognizable at small sizes

### 2. Screenshots
Create the following screenshots in `screenshots/` directory:

#### `demo.gif` (Main Demo)
- Show the complete workflow: start server → edit file → browser auto-refresh
- Duration: 10-15 seconds
- Size: 800x600 or similar
- High quality, smooth animation

#### `features.png` (Features Overview)
- Screenshot showing status bar, commands, and settings
- Highlight key features visually
- Size: 800x600 or similar

#### `quickstart.gif` (Quick Start)
- Show installation and first use
- Duration: 8-10 seconds
- Focus on ease of use

#### Additional Screenshots (Optional)
- `settings.png`: Configuration options
- `context-menu.png`: Right-click menu integration
- `status-bar.png`: Status bar in action

### 3. Documentation Files
Ensure these files are complete and up-to-date:
- ✅ `README.md` - Main documentation (marketplace description)
- ✅ `CHANGELOG.md` - Version history
- ✅ `LICENSE` - MIT license
- ✅ `DEVELOPMENT.md` - Development guide
- ✅ `INSTALLATION.md` - Installation instructions
- ✅ `PUBLISHING.md` - This file

## Pre-Publishing Checklist

### Code Quality
- [ ] All TypeScript compiles without errors
- [ ] Extension loads and activates correctly
- [ ] All commands work as expected
- [ ] Hot reload functionality works
- [ ] Status bar integration works
- [ ] Configuration options work
- [ ] Error handling is robust

### Package.json Validation
- [ ] Publisher name: `naimur-rahman`
- [ ] Version follows semantic versioning
- [ ] Icon path is correct: `images/icon.png`
- [ ] Repository URLs are correct
- [ ] Keywords are relevant and complete
- [ ] Categories are appropriate
- [ ] Engine version is correct

### Assets
- [ ] Icon file exists and is 128x128 PNG
- [ ] Screenshots exist and are high quality
- [ ] README.md has proper marketplace formatting
- [ ] All links in README work correctly

## Publishing Steps

### 1. Install VSCE
```bash
npm install -g vsce
```

### 2. Login to Publisher Account
```bash
vsce login naimur-rahman
```
Enter your Personal Access Token when prompted.

### 3. Validate Package
```bash
# Check for issues
vsce ls

# Validate package without publishing
vsce package --no-yarn
```

### 4. Publish Extension
```bash
# Publish to marketplace
vsce publish

# Or publish with specific version
vsce publish 1.0.1
```

### 5. Verify Publication
1. Check [VSCode Marketplace](https://marketplace.visualstudio.com/items?itemName=naimur-rahman.php-hot-reload-server)
2. Install from marketplace to test
3. Verify all features work correctly

## Post-Publishing Tasks

### 1. Update Repository
- Tag the release in Git
- Update version badges in README
- Create GitHub release with changelog

### 2. Monitor and Maintain
- Monitor marketplace reviews and ratings
- Respond to user feedback and issues
- Plan future updates and features

## Version Management

### Semantic Versioning
- **Major** (1.0.0): Breaking changes
- **Minor** (1.1.0): New features, backward compatible
- **Patch** (1.0.1): Bug fixes, backward compatible

### Update Process
1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Test thoroughly
4. Commit changes
5. Publish new version
6. Tag release in Git

## Marketplace Optimization

### SEO Keywords
Include relevant keywords in:
- Extension name
- Description
- Tags/keywords in package.json
- README content

### Quality Indicators
- High-quality icon and screenshots
- Comprehensive documentation
- Regular updates
- Responsive to user feedback
- Good ratings and reviews

## Troubleshooting

### Common Publishing Issues

**Authentication Failed**
- Verify Personal Access Token is correct
- Check token has Marketplace (Manage) scope
- Try logging out and back in: `vsce logout` then `vsce login`

**Package Validation Errors**
- Check package.json syntax
- Verify all required fields are present
- Ensure icon file exists and is correct format

**Icon Not Displaying**
- Verify icon is exactly 128x128 pixels
- Use PNG format only
- Check file path in package.json

**README Not Formatting Correctly**
- Test markdown rendering locally
- Avoid complex HTML in README
- Use standard markdown syntax

## Support and Resources

- [VSCE Documentation](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
- [Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)
- [Marketplace Publisher Portal](https://marketplace.visualstudio.com/manage)
- [Azure DevOps](https://dev.azure.com)

## Next Steps After Publishing

1. **Promote the Extension**
   - Share on social media
   - Write blog posts
   - Submit to developer communities

2. **Gather Feedback**
   - Monitor marketplace reviews
   - Track GitHub issues
   - Engage with users

3. **Plan Updates**
   - Prioritize feature requests
   - Fix reported bugs
   - Improve documentation

4. **Build Community**
   - Encourage contributions
   - Create examples and tutorials
   - Maintain active communication
