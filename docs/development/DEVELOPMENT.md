# Development Guide

This guide explains how to set up the development environment and contribute to the PHP Hot Reload Server extension.

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn
- VSCode
- PHP (for testing)
- Git

## Setup Development Environment

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd php-hot-reload-server
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Compile TypeScript**
   ```bash
   npm run compile
   ```

4. **Open in VSCode**
   ```bash
   code .
   ```

5. **Launch Extension Development Host**
   - Press `F5` or go to `Run > Start Debugging`
   - This opens a new VSCode window with the extension loaded

## Project Structure

```
php-hot-reload-server/
├── src/                          # Source code
│   ├── extension.ts             # Main extension entry point
│   ├── phpServerManager.ts      # PHP server management
│   ├── hotReloadManager.ts      # Hot reload functionality
│   ├── browserIntegration.ts    # Browser integration utilities
│   └── utils.ts                 # Utility functions
├── examples/                     # Example PHP files for testing
│   ├── index.php               # Main demo page
│   ├── about.php               # About page
│   ├── form.php                # Form handling demo
│   ├── api.php                 # API endpoint demo
│   ├── css/style.css           # Demo styles
│   └── js/script.js            # Demo JavaScript
├── out/                         # Compiled JavaScript (generated)
├── package.json                 # Extension manifest and dependencies
├── tsconfig.json               # TypeScript configuration
├── README.md                   # User documentation
├── DEVELOPMENT.md              # This file
├── CHANGELOG.md                # Version history
└── LICENSE                     # MIT license
```

## Development Workflow

### 1. Making Changes

1. Edit TypeScript files in the `src/` directory
2. The extension will automatically recompile when you save files
3. Reload the Extension Development Host window (`Ctrl+R` or `Cmd+R`)
4. Test your changes

### 2. Testing

1. **Manual Testing**
   - Use the example files in the `examples/` directory
   - Test all commands and features
   - Verify hot reload functionality works correctly

2. **Test Different Scenarios**
   - Different PHP versions
   - Various file types and structures
   - Error conditions (PHP not found, port conflicts, etc.)
   - Configuration changes

### 3. Debugging

1. **Extension Debugging**
   - Set breakpoints in TypeScript files
   - Use the Debug Console in the Extension Development Host
   - Check the Output panel for extension logs

2. **Server Debugging**
   - Monitor the "PHP Hot Reload Server" output channel
   - Check browser console for WebSocket errors
   - Use network tools to inspect WebSocket communication

## Code Style and Standards

### TypeScript Guidelines

- Use strict TypeScript configuration
- Provide proper type annotations
- Handle errors gracefully with try-catch blocks
- Use async/await for asynchronous operations
- Follow VSCode extension development best practices

### Code Organization

- Keep classes focused on single responsibilities
- Use dependency injection where appropriate
- Implement proper disposal patterns for resources
- Add comprehensive error handling and logging

### Documentation

- Add JSDoc comments for public methods
- Update README.md for user-facing changes
- Update CHANGELOG.md for all releases
- Include inline comments for complex logic

## Building and Packaging

### Compile for Production

```bash
npm run vscode:prepublish
```

### Package Extension

```bash
# Install vsce if not already installed
npm install -g vsce

# Package the extension
vsce package
```

This creates a `.vsix` file that can be installed in VSCode.

### Install Packaged Extension

```bash
code --install-extension php-hot-reload-server-1.0.0.vsix
```

## Testing Checklist

Before submitting changes, ensure:

- [ ] Extension compiles without errors
- [ ] All commands work correctly
- [ ] Hot reload functionality works
- [ ] Status bar updates properly
- [ ] Configuration changes are respected
- [ ] Error handling works as expected
- [ ] No memory leaks or resource issues
- [ ] Cross-platform compatibility (if possible)

## Common Development Tasks

### Adding New Configuration Options

1. Add the option to `package.json` in the `contributes.configuration.properties` section
2. Update the TypeScript interfaces if needed
3. Use `vscode.workspace.getConfiguration('phpHotReload')` to read the value
4. Update documentation

### Adding New Commands

1. Add command to `package.json` in the `contributes.commands` section
2. Register the command in `extension.ts`
3. Implement the command handler
4. Add to context menus if appropriate
5. Update documentation

### Modifying File Watching

1. Update patterns in `hotReloadManager.ts`
2. Test with various file types
3. Ensure performance is acceptable
4. Update default configuration if needed

## Troubleshooting Development Issues

### TypeScript Compilation Errors

- Check `tsconfig.json` configuration
- Ensure all dependencies are installed
- Verify import paths are correct

### Extension Not Loading

- Check the Extension Development Host console for errors
- Verify `package.json` syntax is correct
- Ensure all required files are present

### Hot Reload Not Working

- Check WebSocket server is starting correctly
- Verify file watcher is detecting changes
- Test browser WebSocket connection
- Check for port conflicts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following the guidelines above
4. Test thoroughly
5. Submit a pull request with a clear description

## Release Process

1. Update version in `package.json`
2. Update `CHANGELOG.md`
3. Test thoroughly
4. Create git tag
5. Package and publish extension

## Resources

- [VSCode Extension API](https://code.visualstudio.com/api)
- [VSCode Extension Guidelines](https://code.visualstudio.com/api/references/extension-guidelines)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [PHP Documentation](https://www.php.net/docs.php)
