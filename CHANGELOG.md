# Changelog

All notable changes to the "PHP Hot Reload Server" extension will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-08-22

### Added
- Initial release of PHP Hot Reload Server extension
- Built-in PHP development server integration
- Hot reload functionality with WebSocket communication
- File watching for PHP, HTML, CSS, and JavaScript files
- Automatic injection of hot reload script into PHP responses
- Status bar integration showing server status
- Configurable server settings (host, port, document root)
- Configurable file watching patterns and exclusions
- Context menu integration for PHP files
- Command palette commands for server management
- Auto-start option for automatic server startup
- Browser integration with visual hot reload indicator
- Comprehensive error handling and logging
- Example PHP files demonstrating functionality

### Features
- **Server Management**: Start, stop, and restart PHP development server
- **Hot Reload**: Automatic browser refresh on file changes
- **File Watching**: Monitor multiple file types with configurable patterns
- **Browser Integration**: WebSocket-based communication with visual indicators
- **Configuration**: Extensive customization options through VSCode settings
- **Status Monitoring**: Real-time server status in status bar
- **Error Handling**: Comprehensive error reporting and recovery
- **Documentation**: Complete README with usage instructions and examples

### Technical Details
- Uses PHP's built-in development server (`php -S`)
- WebSocket server for real-time communication
- File system watching with `chokidar` library
- Automatic script injection via custom PHP router
- TypeScript implementation with full type safety
- Cross-platform compatibility (Windows, macOS, Linux)

### Configuration Options
- `phpHotReload.host`: Server host (default: localhost)
- `phpHotReload.port`: Server port (default: 8000)
- `phpHotReload.phpPath`: Path to PHP executable (default: php)
- `phpHotReload.documentRoot`: Document root directory
- `phpHotReload.autoStart`: Auto-start server option
- `phpHotReload.hotReloadPort`: Hot reload WebSocket port (default: 8001)
- `phpHotReload.watchPatterns`: File patterns to watch
- `phpHotReload.excludePatterns`: File patterns to exclude

### Commands
- `PHP Hot Reload: Start Server`: Start the development server
- `PHP Hot Reload: Stop Server`: Stop the running server
- `PHP Hot Reload: Restart Server`: Restart the server
- `PHP Hot Reload: Open in Browser`: Open site in default browser

### Requirements
- VSCode 1.74.0 or higher
- PHP installed and accessible via command line
- Node.js dependencies: ws, chokidar

### Known Issues
- None at initial release

### Future Enhancements
- SSL/HTTPS support
- Multiple project support
- Custom PHP configuration options
- Integration with popular PHP frameworks
- Performance monitoring and metrics
- Advanced debugging features
