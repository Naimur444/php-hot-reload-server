import * as vscode from 'vscode';
import * as cp from 'child_process';
import * as path from 'path';
import { BrowserIntegration } from './browserIntegration';

export class PHPServerManager implements vscode.Disposable {
    private phpProcess: cp.ChildProcess | null = null;
    private outputChannel: vscode.OutputChannel;
    private context: vscode.ExtensionContext | null = null;
    private statusChangeCallback: (() => void) | null = null;

    constructor(context?: vscode.ExtensionContext) {
        this.context = context || null;
        this.outputChannel = vscode.window.createOutputChannel('PHP Hot Reload Server');
    }

    setStatusChangeCallback(callback: () => void): void {
        this.statusChangeCallback = callback;
    }

    private notifyStatusChange(): void {
        if (this.statusChangeCallback) {
            this.statusChangeCallback();
        }
    }

    async startServer(): Promise<void> {
        if (this.phpProcess) {
            throw new Error('PHP server is already running');
        }

        const config = vscode.workspace.getConfiguration('phpHotReload');
        const host = config.get<string>('host', 'localhost');
        const port = config.get<number>('port', 8000);
        const phpPath = config.get<string>('phpPath', 'php');
        const documentRoot = config.get<string>('documentRoot', '');

        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        if (!workspaceFolder) {
            throw new Error('No workspace folder found');
        }

        const serverRoot = documentRoot 
            ? path.join(workspaceFolder.uri.fsPath, documentRoot)
            : workspaceFolder.uri.fsPath;

        const serverAddress = `${host}:${port}`;

        this.outputChannel.appendLine(`Starting PHP server at http://${serverAddress}`);
        this.outputChannel.appendLine(`Document root: ${serverRoot}`);
        this.outputChannel.appendLine(`PHP executable: ${phpPath}`);

        return new Promise((resolve, reject) => {
            // Check if port is available
            this.checkPortAvailable(port).then(async available => {
                if (!available) {
                    reject(new Error(`Port ${port} is already in use. Please choose a different port in settings or stop the service using that port.`));
                    return;
                }

                // Setup hot reload integration
                try {
                    const hotReloadPort = config.get<number>('hotReloadPort', 8001);
                    await BrowserIntegration.setupHotReload(workspaceFolder.uri.fsPath, hotReloadPort);
                } catch (error) {
                    this.outputChannel.appendLine(`Warning: Failed to setup hot reload integration: ${error}`);
                }

                const routerFile = BrowserIntegration.getRouterFilePath(workspaceFolder.uri.fsPath);
                const args = ['-S', serverAddress, '-t', serverRoot, routerFile];
                
                this.phpProcess = cp.spawn(phpPath, args, {
                    cwd: serverRoot,
                    stdio: ['ignore', 'pipe', 'pipe']
                });

                this.phpProcess.stdout?.on('data', (data) => {
                    this.outputChannel.appendLine(`[STDOUT] ${data.toString()}`);
                });

                this.phpProcess.stderr?.on('data', (data) => {
                    const message = data.toString();
                    this.outputChannel.appendLine(`[STDERR] ${message}`);

                    // PHP development server started message
                    if (message.includes('Development Server') && message.includes('started')) {
                        this.notifyStatusChange();
                        resolve();
                    }
                });

                this.phpProcess.on('error', (error) => {
                    this.outputChannel.appendLine(`[ERROR] ${error.message}`);
                    this.phpProcess = null;
                    this.notifyStatusChange();

                    // Provide more helpful error messages
                    let userMessage = `Failed to start PHP server: ${error.message}`;
                    if (error.message.includes('ENOENT')) {
                        userMessage = 'PHP executable not found. Please check your PHP installation and the phpHotReload.phpPath setting.';
                    } else if (error.message.includes('EACCES')) {
                        userMessage = 'Permission denied. Please check file permissions or try running VS Code as administrator.';
                    }

                    reject(new Error(userMessage));
                });

                this.phpProcess.on('exit', (code, signal) => {
                    this.outputChannel.appendLine(`PHP server exited with code ${code}, signal ${signal}`);
                    this.phpProcess = null;
                    this.notifyStatusChange();
                });

                // Timeout for server start
                setTimeout(() => {
                    if (this.phpProcess && !this.phpProcess.killed) {
                        this.notifyStatusChange();
                        resolve();
                    }
                }, 2000);
            }).catch(reject);
        });
    }

    async stopServer(): Promise<void> {
        if (!this.phpProcess) {
            throw new Error('PHP server is not running');
        }

        return new Promise((resolve) => {
            if (this.phpProcess) {
                this.phpProcess.on('exit', async () => {
                    this.phpProcess = null;
                    this.outputChannel.appendLine('PHP server stopped');

                    // Cleanup hot reload integration
                    const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
                    if (workspaceFolder) {
                        try {
                            await BrowserIntegration.cleanupHotReload(workspaceFolder.uri.fsPath);
                        } catch (error) {
                            this.outputChannel.appendLine(`Warning: Failed to cleanup hot reload: ${error}`);
                        }
                    }

                    this.notifyStatusChange();
                    resolve();
                });

                this.phpProcess.kill('SIGTERM');

                // Force kill after 5 seconds if not terminated
                setTimeout(() => {
                    if (this.phpProcess && !this.phpProcess.killed) {
                        this.phpProcess.kill('SIGKILL');
                    }
                }, 5000);
            } else {
                resolve();
            }
        });
    }

    isRunning(): boolean {
        return this.phpProcess !== null && !this.phpProcess.killed;
    }

    openInBrowser(): void {
        if (!this.isRunning()) {
            vscode.window.showWarningMessage('PHP server is not running. Start the server first.');
            return;
        }

        const config = vscode.workspace.getConfiguration('phpHotReload');
        const host = config.get<string>('host', 'localhost');
        const port = config.get<number>('port', 8000);

        const url = `http://${host}:${port}`;
        vscode.env.openExternal(vscode.Uri.parse(url));
    }

    showLogs(): void {
        this.outputChannel.show();
    }



    private async checkPortAvailable(port: number): Promise<boolean> {
        return new Promise((resolve) => {
            const server = require('net').createServer();
            server.listen(port, () => {
                server.once('close', () => resolve(true));
                server.close();
            });
            server.on('error', () => resolve(false));
        });
    }

    dispose(): void {
        if (this.phpProcess) {
            this.phpProcess.kill('SIGTERM');
        }
        this.outputChannel.dispose();
    }
}
