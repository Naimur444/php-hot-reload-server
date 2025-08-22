# Installation Guide - PHP Hot Reload Server Extension

This guide explains how to install the PHP Hot Reload Server extension in VSCode.

## Prerequisites

Before installing, ensure you have:
- **VSCode** 1.74.0 or higher
- **PHP** installed and accessible via command line
- **Node.js** and **npm** (for development installation)

## Installation Methods

### Method 1: Package and Install (Recommended)

This method creates a `.vsix` file that can be installed in any VSCode instance.

#### Step 1: Install VSCE (VSCode Extension Manager)
```bash
npm install -g vsce
```

#### Step 2: Package the Extension
Navigate to the extension directory and run:
```bash
cd /path/to/php-hot-reload-extension
npm install
npm run compile
vsce package
```

This creates a file like `php-hot-reload-server-1.0.0.vsix`

#### Step 3: Install the Extension
**Option A: Using Command Line**
```bash
code --install-extension php-hot-reload-server-1.0.0.vsix
```

**Option B: Using VSCode UI**
1. Open VSCode
2. Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
3. Type "Extensions: Install from VSIX"
4. Select the `.vsix` file you created
5. Restart VSCode when prompted

### Method 2: Development Installation

For development and testing purposes.

#### Step 1: Open Extension in VSCode
```bash
cd /path/to/php-hot-reload-extension
code .
```

#### Step 2: Launch Extension Development Host
1. Press `F5` or go to `Run > Start Debugging`
2. This opens a new VSCode window with the extension loaded
3. The extension is now active in this development window

### Method 3: Symlink Installation (Advanced)

For developers who want the extension permanently available.

#### Step 1: Find VSCode Extensions Directory

**Windows:**
```
%USERPROFILE%\.vscode\extensions
```

**macOS:**
```
~/.vscode/extensions
```

**Linux:**
```
~/.vscode/extensions
```

#### Step 2: Create Symlink
```bash
# Navigate to extensions directory
cd ~/.vscode/extensions  # (adjust path for your OS)

# Create symlink
ln -s /path/to/php-hot-reload-extension php-hot-reload-server

# Restart VSCode
```

## Verification

After installation, verify the extension is working:

1. **Check Extension is Installed**
   - Go to Extensions view (`Ctrl+Shift+X`)
   - Search for "PHP Hot Reload"
   - Should appear in installed extensions

2. **Test Commands**
   - Press `Ctrl+Shift+P`
   - Type "PHP Hot Reload"
   - Should see available commands:
     - PHP Hot Reload: Start Server
     - PHP Hot Reload: Stop Server
     - PHP Hot Reload: Restart Server
     - PHP Hot Reload: Open in Browser

3. **Test with Example Files**
   - Open the `examples` folder from this extension
   - Run "PHP Hot Reload: Start Server"
   - Should see status bar indicator
   - Open browser to test hot reload

## Configuration

After installation, configure the extension:

1. Go to `File > Preferences > Settings`
2. Search for "PHP Hot Reload"
3. Configure options like:
   - Server host and port
   - PHP executable path
   - Document root
   - Watch patterns

## Troubleshooting Installation

### Extension Not Appearing
- Restart VSCode completely
- Check VSCode version (must be 1.74.0+)
- Verify `.vsix` file was created successfully

### Commands Not Working
- Check if PHP is installed: `php --version`
- Verify extension is enabled in Extensions view
- Check VSCode Output panel for errors

### Permission Issues
- On macOS/Linux, ensure execute permissions:
  ```bash
  chmod +x /path/to/extension/out/*.js
  ```

### Port Conflicts
- Default ports: 8000 (server), 8001 (hot reload)
- Change in settings if ports are in use
- Check firewall settings

## Uninstallation

### From VSCode UI
1. Go to Extensions view (`Ctrl+Shift+X`)
2. Find "PHP Hot Reload Server"
3. Click gear icon → Uninstall

### From Command Line
```bash
code --uninstall-extension naimur-rahman.php-hot-reload-server
```

### Manual Removal
Delete the extension folder from:
- Windows: `%USERPROFILE%\.vscode\extensions\php-hot-reload-server-*`
- macOS/Linux: `~/.vscode/extensions/php-hot-reload-server-*`

## Publishing to Marketplace (Optional)

To publish to VSCode Marketplace:

1. **Create Publisher Account**
   - Go to [Visual Studio Marketplace](https://marketplace.visualstudio.com/manage)
   - Create publisher account

2. **Login with VSCE**
   ```bash
   vsce login your-publisher-name
   ```

3. **Publish Extension**
   ```bash
   vsce publish
   ```

## Next Steps

After installation:
1. Read the [README.md](README.md) for usage instructions
2. Try the example files in the `examples/` directory
3. Configure settings for your workflow
4. Check [DEVELOPMENT.md](DEVELOPMENT.md) if you want to contribute

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Look at VSCode Output panel for error messages
3. Verify PHP installation and accessibility
4. Check extension logs in VSCode Developer Tools
