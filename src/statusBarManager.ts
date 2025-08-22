import * as vscode from 'vscode';
import { PHPServerManager } from './phpServerManager';
import { HotReloadManager } from './hotReloadManager';

export class StatusBarManager implements vscode.Disposable {
    private toggleButton: vscode.StatusBarItem;
    private browserButton: vscode.StatusBarItem;
    private phpServerManager: PHPServerManager;
    private hotReloadManager: HotReloadManager;
    private context: vscode.ExtensionContext;

    constructor(context: vscode.ExtensionContext, phpServerManager: PHPServerManager, hotReloadManager: HotReloadManager) {
        console.log('StatusBarManager: Initializing...');
        this.context = context;
        this.phpServerManager = phpServerManager;
        this.hotReloadManager = hotReloadManager;

        // Create status bar items with unique IDs
        this.toggleButton = vscode.window.createStatusBarItem('phpHotReload.toggle', vscode.StatusBarAlignment.Left, 100);
        this.browserButton = vscode.window.createStatusBarItem('phpHotReload.browser', vscode.StatusBarAlignment.Left, 99);

        // Set initial values immediately
        this.toggleButton.text = '$(play-circle) Go Live';
        this.toggleButton.tooltip = 'Start PHP Development Server';
        this.toggleButton.command = 'phpHotReload.statusBar.toggle';
        this.toggleButton.show();

        this.browserButton.text = '$(globe) Open Browser';
        this.browserButton.tooltip = 'Open in Browser';
        this.browserButton.command = 'phpHotReload.statusBar.openBrowser';
        // Don't show browser button initially

        console.log('StatusBarManager: Status bar items created and shown');
        this.setupStatusBar();
        this.updateStatusBar();
        console.log('StatusBarManager: Initialization complete');
    }

    private setupStatusBar(): void {
        // Register status bar commands
        const toggleServerCommand = vscode.commands.registerCommand('phpHotReload.statusBar.toggle', async () => {
            if (this.phpServerManager.isRunning()) {
                await this.stopServer();
            } else {
                await this.startServer();
            }
        });

        const showMenuCommand = vscode.commands.registerCommand('phpHotReload.statusBar.showMenu', async () => {
            await this.showContextMenu();
        });

        const openBrowserCommand = vscode.commands.registerCommand('phpHotReload.statusBar.openBrowser', () => {
            this.phpServerManager.openInBrowser();
        });

        this.context.subscriptions.push(toggleServerCommand, showMenuCommand, openBrowserCommand);
    }

    private async showContextMenu(): Promise<void> {
        const isRunning = this.phpServerManager.isRunning();
        
        const menuItems: vscode.QuickPickItem[] = [];
        
        if (isRunning) {
            menuItems.push(
                { label: '$(stop) Stop Server', description: 'Stop the PHP development server' },
                { label: '$(refresh) Restart Server', description: 'Restart the PHP development server' },
                { label: '$(globe) Open in Browser', description: 'Open the server URL in browser' },
                { label: '$(output) Show Logs', description: 'Show server output logs' }
            );
        } else {
            menuItems.push(
                { label: '$(play) Start Server', description: 'Start the PHP development server' },
                { label: '$(output) Show Logs', description: 'Show server output logs' }
            );
        }
        
        menuItems.push(
            { label: '$(gear) Settings', description: 'Open PHP Hot Reload settings' }
        );

        const selected = await vscode.window.showQuickPick(menuItems, {
            placeHolder: 'PHP Hot Reload Server Actions'
        });

        if (selected) {
            await this.handleMenuSelection(selected.label);
        }
    }

    private async handleMenuSelection(label: string): Promise<void> {
        try {
            switch (label) {
                case '$(play) Start Server':
                    await this.startServer();
                    break;
                case '$(stop) Stop Server':
                    await this.stopServer();
                    break;
                case '$(refresh) Restart Server':
                    await this.restartServer();
                    break;
                case '$(globe) Open in Browser':
                    this.phpServerManager.openInBrowser();
                    break;
                case '$(output) Show Logs':
                    this.showLogs();
                    break;
                case '$(gear) Settings':
                    await vscode.commands.executeCommand('workbench.action.openSettings', 'phpHotReload');
                    break;
            }
        } catch (error) {
            vscode.window.showErrorMessage(`Action failed: ${error}`);
        }
    }

    private async startServer(): Promise<void> {
        try {
            // Update UI to show starting state
            this.toggleButton.text = '$(loading~spin) Starting...';
            this.toggleButton.tooltip = 'Starting PHP Development Server...';

            await this.phpServerManager.startServer();
            await this.hotReloadManager.start();
            this.updateStatusBar();

            const config = vscode.workspace.getConfiguration('phpHotReload');
            const host = config.get<string>('host', 'localhost');
            const port = config.get<number>('port', 8000);
            vscode.window.showInformationMessage(`PHP Server started successfully at http://${host}:${port}`);
        } catch (error) {
            this.updateStatusBar(); // Reset UI state
            vscode.window.showErrorMessage(`${error}`);
        }
    }

    private async stopServer(): Promise<void> {
        try {
            // Update UI to show stopping state
            this.toggleButton.text = '$(loading~spin) Stopping...';
            this.toggleButton.tooltip = 'Stopping PHP Development Server...';

            await this.phpServerManager.stopServer();
            await this.hotReloadManager.stop();
            this.updateStatusBar();
            vscode.window.showInformationMessage('PHP Server stopped successfully!');
        } catch (error) {
            this.updateStatusBar(); // Reset UI state
            vscode.window.showErrorMessage(`Failed to stop PHP server: ${error}`);
        }
    }

    private async restartServer(): Promise<void> {
        try {
            await this.phpServerManager.stopServer();
            await this.hotReloadManager.stop();
            await this.phpServerManager.startServer();
            await this.hotReloadManager.start();
            this.updateStatusBar();
            vscode.window.showInformationMessage('PHP Server restarted successfully!');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to restart PHP server: ${error}`);
        }
    }

    private showLogs(): void {
        // This will be handled by the PHPServerManager's output channel
        vscode.commands.executeCommand('workbench.action.output.toggleOutput');
    }

    public updateStatusBar(): void {
        const isRunning = this.phpServerManager.isRunning();
        console.log(`StatusBarManager: Updating status bar, server running: ${isRunning}`);

        const config = vscode.workspace.getConfiguration('phpHotReload');
        const host = config.get<string>('host', 'localhost');
        const port = config.get<number>('port', 8000);

        // Update toggle button
        if (isRunning) {
            this.toggleButton.text = '$(stop-circle) Stop Server';
            this.toggleButton.tooltip = 'Stop PHP Development Server';
            this.toggleButton.backgroundColor = new vscode.ThemeColor('statusBarItem.errorBackground');
        } else {
            this.toggleButton.text = '$(play-circle) Go Live';
            this.toggleButton.tooltip = 'Start PHP Development Server';
            this.toggleButton.backgroundColor = undefined;
        }
        this.toggleButton.command = 'phpHotReload.statusBar.toggle';

        // Update browser button
        if (isRunning) {
            this.browserButton.text = '$(globe) Open Browser';
            this.browserButton.tooltip = `Open http://${host}:${port} in browser`;
            this.browserButton.command = 'phpHotReload.statusBar.openBrowser';
            this.browserButton.show();
        } else {
            this.browserButton.hide();
        }

        // Always show the toggle button
        this.toggleButton.show();

        console.log(`StatusBarManager: Status bar updated - Toggle: ${this.toggleButton.text}, Browser visible: ${isRunning}`);
    }

    // Method to be called when server status changes
    public onServerStatusChanged(): void {
        this.updateStatusBar();
    }

    dispose(): void {
        this.toggleButton.dispose();
        this.browserButton.dispose();
    }
}
