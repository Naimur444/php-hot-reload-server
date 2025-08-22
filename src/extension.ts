import * as vscode from 'vscode';
import { PHPServerManager } from './phpServerManager';
import { HotReloadManager } from './hotReloadManager';
import { StatusBarManager } from './statusBarManager';

let phpServerManager: PHPServerManager;
let hotReloadManager: HotReloadManager;
let statusBarManager: StatusBarManager;

export function activate(context: vscode.ExtensionContext) {
    console.log('PHP Hot Reload Server extension is now active!');

    // Initialize managers
    phpServerManager = new PHPServerManager(context);
    hotReloadManager = new HotReloadManager();
    statusBarManager = new StatusBarManager(context, phpServerManager, hotReloadManager);

    // Set up status change callback
    phpServerManager.setStatusChangeCallback(() => {
        statusBarManager.onServerStatusChanged();
    });

    // Register main commands
    const startServerCommand = vscode.commands.registerCommand('phpHotReload.startServer', async () => {
        try {
            await phpServerManager.startServer();
            await hotReloadManager.start();
            statusBarManager.onServerStatusChanged();
            vscode.window.showInformationMessage('PHP Server started successfully!');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to start PHP server: ${error}`);
        }
    });

    const stopServerCommand = vscode.commands.registerCommand('phpHotReload.stopServer', async () => {
        try {
            await phpServerManager.stopServer();
            await hotReloadManager.stop();
            statusBarManager.onServerStatusChanged();
            vscode.window.showInformationMessage('PHP Server stopped successfully!');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to stop PHP server: ${error}`);
        }
    });

    const restartServerCommand = vscode.commands.registerCommand('phpHotReload.restartServer', async () => {
        try {
            await phpServerManager.stopServer();
            await hotReloadManager.stop();
            await phpServerManager.startServer();
            await hotReloadManager.start();
            statusBarManager.onServerStatusChanged();
            vscode.window.showInformationMessage('PHP Server restarted successfully!');
        } catch (error) {
            vscode.window.showErrorMessage(`Failed to restart PHP server: ${error}`);
        }
    });

    const openInBrowserCommand = vscode.commands.registerCommand('phpHotReload.openInBrowser', () => {
        phpServerManager.openInBrowser();
    });

    // Register status bar commands (these are registered in StatusBarManager but need to be accessible)
    const statusBarStartCommand = vscode.commands.registerCommand('phpHotReload.statusBar.start', async () => {
        await vscode.commands.executeCommand('phpHotReload.startServer');
    });

    const statusBarStopCommand = vscode.commands.registerCommand('phpHotReload.statusBar.stop', async () => {
        await vscode.commands.executeCommand('phpHotReload.stopServer');
    });

    const statusBarRestartCommand = vscode.commands.registerCommand('phpHotReload.statusBar.restart', async () => {
        await vscode.commands.executeCommand('phpHotReload.restartServer');
    });

    const statusBarShowLogsCommand = vscode.commands.registerCommand('phpHotReload.statusBar.showLogs', () => {
        phpServerManager.showLogs();
    });

    // Test command to verify extension is working
    const testCommand = vscode.commands.registerCommand('phpHotReload.test', () => {
        vscode.window.showInformationMessage('PHP Hot Reload extension is working! Status bar should be visible.');
        statusBarManager.onServerStatusChanged(); // Force status bar update
    });

    // Register disposables
    context.subscriptions.push(
        startServerCommand,
        stopServerCommand,
        restartServerCommand,
        openInBrowserCommand,
        statusBarStartCommand,
        statusBarStopCommand,
        statusBarRestartCommand,
        statusBarShowLogsCommand,
        testCommand,
        phpServerManager,
        hotReloadManager,
        statusBarManager
    );

    // Auto-start if configured
    const config = vscode.workspace.getConfiguration('phpHotReload');
    if (config.get('autoStart')) {
        vscode.commands.executeCommand('phpHotReload.startServer');
    }

    // Listen for configuration changes
    vscode.workspace.onDidChangeConfiguration(event => {
        if (event.affectsConfiguration('phpHotReload')) {
            if (phpServerManager.isRunning()) {
                vscode.window.showInformationMessage(
                    'PHP Hot Reload configuration changed. Restart the server to apply changes.',
                    'Restart'
                ).then(selection => {
                    if (selection === 'Restart') {
                        vscode.commands.executeCommand('phpHotReload.restartServer');
                    }
                });
            }
        }
    });
}

export function deactivate() {
    if (phpServerManager) {
        phpServerManager.dispose();
    }
    if (hotReloadManager) {
        hotReloadManager.dispose();
    }
    if (statusBarManager) {
        statusBarManager.dispose();
    }
}
