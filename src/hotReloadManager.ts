import * as vscode from 'vscode';
import * as WebSocket from 'ws';
import * as http from 'http';
import * as path from 'path';
import * as fs from 'fs';

export class HotReloadManager implements vscode.Disposable {
    private wsServer: WebSocket.Server | null = null;
    private httpServer: http.Server | null = null;
    private clients: Set<WebSocket> = new Set();
    private outputChannel: vscode.OutputChannel;
    private fileWatcher: vscode.FileSystemWatcher | null = null;

    constructor() {
        this.outputChannel = vscode.window.createOutputChannel('PHP Hot Reload - File Watcher');
    }

    async start(): Promise<void> {
        if (this.fileWatcher || this.wsServer) {
            throw new Error('Hot reload is already running');
        }

        const config = vscode.workspace.getConfiguration('phpHotReload');
        const hotReloadPort = config.get<number>('hotReloadPort', 8001);
        const watchPatterns = config.get<string[]>('watchPatterns', ['**/*.php', '**/*.html', '**/*.css', '**/*.js']);
        const excludePatterns = config.get<string[]>('excludePatterns', ['**/node_modules/**', '**/vendor/**', '**/.git/**']);

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            throw new Error('No workspace folder found');
        }

        const watchPath = workspaceFolder.uri.fsPath;

        // Start WebSocket server
        await this.startWebSocketServer(hotReloadPort);

        // Start file watcher
        this.startFileWatcher(watchPath, watchPatterns, excludePatterns);

        this.outputChannel.appendLine(`Hot reload started on port ${hotReloadPort}`);
        this.outputChannel.appendLine(`Watching: ${watchPatterns.join(', ')}`);
        this.outputChannel.appendLine(`Excluding: ${excludePatterns.join(', ')}`);
    }

    async stop(): Promise<void> {
        if (this.fileWatcher) {
            this.fileWatcher.dispose();
            this.fileWatcher = null;
        }

        if (this.wsServer) {
            this.clients.forEach(client => {
                if (client.readyState === WebSocket.OPEN) {
                    client.close();
                }
            });
            this.clients.clear();
            this.wsServer.close();
            this.wsServer = null;
        }

        if (this.httpServer) {
            this.httpServer.close();
            this.httpServer = null;
        }

        this.outputChannel.appendLine('Hot reload stopped');
    }

    private async startWebSocketServer(port: number): Promise<void> {
        return new Promise((resolve, reject) => {
            // Create HTTP server to serve the hot reload script
            this.httpServer = http.createServer((req, res) => {
                if (req.url === '/hot-reload.js') {
                    res.writeHead(200, { 'Content-Type': 'application/javascript' });
                    res.end(this.getHotReloadScript(port));
                } else {
                    res.writeHead(404);
                    res.end('Not Found');
                }
            });

            this.httpServer.listen(port, () => {
                this.outputChannel.appendLine(`Hot reload HTTP server listening on port ${port}`);
            });

            // Create WebSocket server
            this.wsServer = new WebSocket.Server({ server: this.httpServer });

            this.wsServer.on('connection', (ws) => {
                this.clients.add(ws);
                this.outputChannel.appendLine(`Client connected. Total clients: ${this.clients.size}`);

                ws.on('close', () => {
                    this.clients.delete(ws);
                    this.outputChannel.appendLine(`Client disconnected. Total clients: ${this.clients.size}`);
                });

                ws.on('error', (error) => {
                    this.outputChannel.appendLine(`WebSocket error: ${error.message}`);
                    this.clients.delete(ws);
                });

                // Send initial connection message
                ws.send(JSON.stringify({ type: 'connected', message: 'Hot reload connected' }));
            });

            this.wsServer.on('error', (error) => {
                this.outputChannel.appendLine(`WebSocket server error: ${error.message}`);
                reject(error);
            });

            resolve();
        });
    }

    private startFileWatcher(watchPath: string, watchPatterns: string[], excludePatterns: string[]): void {
        // Use VS Code's built-in file system watcher instead of chokidar
        const pattern = new vscode.RelativePattern(watchPath, '**/*.{php,html,css,js}');
        this.fileWatcher = vscode.workspace.createFileSystemWatcher(pattern);

        this.fileWatcher.onDidChange((uri) => {
            const relativePath = vscode.workspace.asRelativePath(uri);
            this.outputChannel.appendLine(`File changed: ${relativePath}`);
            this.notifyClients('reload', { file: relativePath, type: 'change' });
        });

        this.fileWatcher.onDidCreate((uri) => {
            const relativePath = vscode.workspace.asRelativePath(uri);
            this.outputChannel.appendLine(`File added: ${relativePath}`);
            this.notifyClients('reload', { file: relativePath, type: 'add' });
        });

        this.fileWatcher.onDidDelete((uri) => {
            const relativePath = vscode.workspace.asRelativePath(uri);
            this.outputChannel.appendLine(`File deleted: ${relativePath}`);
            this.notifyClients('reload', { file: relativePath, type: 'delete' });
        });
    }

    private notifyClients(type: string, data: any): void {
        const message = JSON.stringify({ type, data, timestamp: Date.now() });
        
        this.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    }

    private getHotReloadScript(port: number): string {
        return `
(function() {
    'use strict';
    
    let ws;
    let reconnectAttempts = 0;
    const maxReconnectAttempts = 10;
    const reconnectInterval = 2000;
    
    function connect() {
        ws = new WebSocket('ws://localhost:${port}');
        
        ws.onopen = function() {
            console.log('[Hot Reload] Connected to hot reload server');
            reconnectAttempts = 0;
        };
        
        ws.onmessage = function(event) {
            try {
                const message = JSON.parse(event.data);
                console.log('[Hot Reload] Received:', message);
                
                if (message.type === 'reload') {
                    console.log('[Hot Reload] Reloading page due to file change:', message.data.file);
                    window.location.reload();
                }
            } catch (e) {
                console.error('[Hot Reload] Error parsing message:', e);
            }
        };
        
        ws.onclose = function() {
            console.log('[Hot Reload] Connection closed');
            if (reconnectAttempts < maxReconnectAttempts) {
                reconnectAttempts++;
                console.log(\`[Hot Reload] Attempting to reconnect (\${reconnectAttempts}/\${maxReconnectAttempts})...\`);
                setTimeout(connect, reconnectInterval);
            } else {
                console.log('[Hot Reload] Max reconnection attempts reached');
            }
        };
        
        ws.onerror = function(error) {
            console.error('[Hot Reload] WebSocket error:', error);
        };
    }
    
    // Start connection
    connect();
    
    // Add visual indicator
    const indicator = document.createElement('div');
    indicator.id = 'hot-reload-indicator';
    indicator.style.cssText = \`
        position: fixed;
        top: 10px;
        right: 10px;
        background: #4CAF50;
        color: white;
        padding: 5px 10px;
        border-radius: 3px;
        font-family: monospace;
        font-size: 12px;
        z-index: 9999;
        opacity: 0.8;
    \`;
    indicator.textContent = 'Hot Reload Active';
    document.body.appendChild(indicator);
    
    // Update indicator based on connection status
    function updateIndicator() {
        if (ws && ws.readyState === WebSocket.OPEN) {
            indicator.style.background = '#4CAF50';
            indicator.textContent = 'Hot Reload Active';
        } else {
            indicator.style.background = '#f44336';
            indicator.textContent = 'Hot Reload Disconnected';
        }
    }
    
    setInterval(updateIndicator, 1000);
})();
`;
    }

    dispose(): void {
        this.stop().catch(error => {
            this.outputChannel.appendLine(`Error stopping hot reload: ${error.message}`);
        });
        this.outputChannel.dispose();
    }
}
