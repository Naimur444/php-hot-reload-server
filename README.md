# PHP Hot Reload Server

[![Version](https://img.shields.io/visual-studio-marketplace/v/naimur-rahman.php-hot-reload-server)](https://marketplace.visualstudio.com/items?itemName=naimur-rahman.php-hot-reload-server)
[![Downloads](https://img.shields.io/visual-studio-marketplace/d/naimur-rahman.php-hot-reload-server)](https://marketplace.visualstudio.com/items?itemName=naimur-rahman.php-hot-reload-server)
[![Rating](https://img.shields.io/visual-studio-marketplace/r/naimur-rahman.php-hot-reload-server)](https://marketplace.visualstudio.com/items?itemName=naimur-rahman.php-hot-reload-server)

A powerful VSCode extension that provides a PHP development server with **hot reload functionality**. Automatically refreshes your browser when PHP, HTML, CSS, or JavaScript files change, making PHP development faster and more efficient.

![PHP Hot Reload Demo](screenshots/demo.gif)

## ✨ Features

- 🚀 **Built-in PHP Development Server**: Start a PHP server directly from VSCode with one click
- 🔥 **Hot Reload**: Automatically refresh browser when files change - no more manual refreshing!
- 📁 **Smart File Watching**: Monitor multiple file types (PHP, HTML, CSS, JS) with configurable patterns
- ⚙️ **Highly Configurable**: Customize host, port, document root, PHP path, and watch patterns
- 📊 **Status Bar Integration**: See server status and quick actions at a glance
- 🎯 **Context Menu Integration**: Right-click PHP files to start server instantly
- 🔧 **Auto-injection**: Automatically injects hot reload script into PHP responses
- 🌐 **Cross-platform**: Works on Windows, macOS, and Linux
- 🎨 **Visual Indicators**: Browser shows connection status and reload notifications
- ⚡ **Fast & Lightweight**: Minimal performance impact on your development workflow

![Features Overview](screenshots/features.png)

## Requirements

- PHP installed and available in your system PATH
- VSCode 1.74.0 or higher

## 📦 Installation

### From VSCode Marketplace (Recommended)
1. Open VSCode
2. Go to Extensions (`Ctrl+Shift+X`)
3. Search for "PHP Hot Reload Server"
4. Click "Install"

### Manual Installation
1. Download the `.vsix` file from releases
2. Open VSCode
3. Press `Ctrl+Shift+P` → "Extensions: Install from VSIX"
4. Select the downloaded file

### Prerequisites
- **PHP** installed and accessible via command line (`php --version`)
- **VSCode** 1.74.0 or higher

## 🚀 Quick Start

1. **Install the extension** from the VSCode marketplace
2. **Open a folder** containing PHP files in VSCode
3. **Start the server**: Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac) → "PHP Hot Reload: Start Server"
4. **Open in browser**: Click the status bar item or use "PHP Hot Reload: Open in Browser"
5. **Start coding**: Make changes to your PHP files and watch the browser refresh automatically! ✨

![Quick Start](screenshots/quickstart.gif)

## Commands

- `PHP Hot Reload: Start Server` - Start the PHP development server with hot reload
- `PHP Hot Reload: Stop Server` - Stop the running server
- `PHP Hot Reload: Restart Server` - Restart the server (useful after config changes)
- `PHP Hot Reload: Open in Browser` - Open the current site in your default browser

## Configuration

Configure the extension through VSCode settings (`File > Preferences > Settings` and search for "PHP Hot Reload"):

### Server Settings

- `phpHotReload.host` (default: `"localhost"`) - Host for the PHP development server
- `phpHotReload.port` (default: `8000`) - Port for the PHP development server
- `phpHotReload.phpPath` (default: `"php"`) - Path to PHP executable
- `phpHotReload.documentRoot` (default: `""`) - Document root relative to workspace (empty = workspace root)
- `phpHotReload.autoStart` (default: `false`) - Automatically start server when opening PHP files

### Hot Reload Settings

- `phpHotReload.hotReloadPort` (default: `8001`) - Port for the hot reload WebSocket server
- `phpHotReload.watchPatterns` (default: `["**/*.php", "**/*.html", "**/*.css", "**/*.js"]`) - File patterns to watch
- `phpHotReload.excludePatterns` (default: `["**/node_modules/**", "**/vendor/**", "**/.git/**"]`) - Patterns to exclude

### Example Configuration

```json
{
  "phpHotReload.host": "0.0.0.0",
  "phpHotReload.port": 3000,
  "phpHotReload.documentRoot": "public",
  "phpHotReload.autoStart": true,
  "phpHotReload.watchPatterns": [
    "**/*.php",
    "**/*.html",
    "**/*.css",
    "**/*.js",
    "**/*.json"
  ]
}
```

## How It Works

1. **PHP Server**: Uses PHP's built-in development server (`php -S`) with a custom router
2. **File Watching**: Monitors file changes using the `chokidar` library
3. **WebSocket Communication**: Establishes WebSocket connection between browser and extension
4. **Auto-injection**: Automatically injects hot reload script into PHP responses
5. **Browser Refresh**: Sends reload commands to connected browsers when files change

## Project Structure

```
your-php-project/
├── index.php
├── about.php
├── css/
│   └── style.css
├── js/
│   └── script.js
└── includes/
    └── header.php
```

## Troubleshooting

### Server Won't Start

- **Check PHP Installation**: Run `php --version` in terminal
- **Port Already in Use**: Change the port in settings or stop other services using the port
- **Permission Issues**: Ensure VSCode has permission to execute PHP

### Hot Reload Not Working

- **Check Browser Console**: Look for WebSocket connection errors
- **Firewall Issues**: Ensure the hot reload port (default 8001) is not blocked
- **File Patterns**: Verify your file changes match the watch patterns in settings

### Common Issues

1. **PHP not found**: Set the correct path in `phpHotReload.phpPath`
2. **Wrong document root**: Adjust `phpHotReload.documentRoot` to point to your web root
3. **Port conflicts**: Use different ports for server and hot reload

## 🤝 Contributing

We welcome contributions! Please see [DEVELOPMENT.md](DEVELOPMENT.md) for detailed development instructions.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🐛 Issues & Support

- **Bug Reports**: [GitHub Issues](https://github.com/Naimur444/php-hot-reload-server/issues)
- **Feature Requests**: [GitHub Issues](https://github.com/Naimur444/php-hot-reload-server/issues)
- **Documentation**: [GitHub Wiki](https://github.com/Naimur444/php-hot-reload-server/wiki)

## ⭐ Show Your Support

If this extension helps you, please:
- ⭐ Star the repository
- 📝 Leave a review on the marketplace
- 🐛 Report bugs or suggest features
- 🤝 Contribute to the project

## 📋 Changelog

See [CHANGELOG.md](CHANGELOG.md) for detailed version history.

### 1.0.0 - Initial Release
- ✨ PHP development server integration
- 🔥 Hot reload functionality
- 📁 File watching and auto-refresh
- 📊 Status bar integration
- ⚙️ Configurable settings
- 🎯 Context menu integration
