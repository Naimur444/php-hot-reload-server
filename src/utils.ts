import * as vscode from 'vscode';
import * as path from 'path';

export class Utils {
    /**
     * Gets the workspace root path
     */
    static getWorkspaceRoot(): string | undefined {
        const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
        return workspaceFolder?.uri.fsPath;
    }

    /**
     * Gets the document root path based on configuration
     */
    static getDocumentRoot(): string | undefined {
        const workspaceRoot = this.getWorkspaceRoot();
        if (!workspaceRoot) {
            return undefined;
        }

        const config = vscode.workspace.getConfiguration('phpHotReload');
        const documentRoot = config.get<string>('documentRoot', '');
        
        return documentRoot 
            ? path.join(workspaceRoot, documentRoot)
            : workspaceRoot;
    }

    /**
     * Checks if PHP is available in the system
     */
    static async checkPhpAvailable(phpPath: string = 'php'): Promise<boolean> {
        return new Promise((resolve) => {
            const { spawn } = require('child_process');
            const php = spawn(phpPath, ['--version']);
            
            php.on('error', () => resolve(false));
            php.on('close', (code: number) => resolve(code === 0));
        });
    }

    /**
     * Gets the server URL based on configuration
     */
    static getServerUrl(): string {
        const config = vscode.workspace.getConfiguration('phpHotReload');
        const host = config.get<string>('host', 'localhost');
        const port = config.get<number>('port', 8000);
        
        return `http://${host}:${port}`;
    }

    /**
     * Shows a notification with action buttons
     */
    static async showNotificationWithActions(
        message: string, 
        type: 'info' | 'warning' | 'error' = 'info',
        actions: string[] = []
    ): Promise<string | undefined> {
        switch (type) {
            case 'warning':
                return vscode.window.showWarningMessage(message, ...actions);
            case 'error':
                return vscode.window.showErrorMessage(message, ...actions);
            default:
                return vscode.window.showInformationMessage(message, ...actions);
        }
    }

    /**
     * Validates the extension configuration
     */
    static validateConfiguration(): { valid: boolean; errors: string[] } {
        const config = vscode.workspace.getConfiguration('phpHotReload');
        const errors: string[] = [];

        // Check port ranges
        const port = config.get<number>('port', 8000);
        const hotReloadPort = config.get<number>('hotReloadPort', 8001);

        if (port < 1 || port > 65535) {
            errors.push('Server port must be between 1 and 65535');
        }

        if (hotReloadPort < 1 || hotReloadPort > 65535) {
            errors.push('Hot reload port must be between 1 and 65535');
        }

        if (port === hotReloadPort) {
            errors.push('Server port and hot reload port cannot be the same');
        }

        // Check document root
        const documentRoot = config.get<string>('documentRoot', '');
        if (documentRoot) {
            const workspaceRoot = this.getWorkspaceRoot();
            if (workspaceRoot) {
                const fullDocumentRoot = path.join(workspaceRoot, documentRoot);
                const fs = require('fs');
                if (!fs.existsSync(fullDocumentRoot)) {
                    errors.push(`Document root directory does not exist: ${documentRoot}`);
                }
            }
        }

        return {
            valid: errors.length === 0,
            errors
        };
    }

    /**
     * Formats file size in human readable format
     */
    static formatFileSize(bytes: number): string {
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        if (bytes === 0) return '0 Bytes';
        const i = Math.floor(Math.log(bytes) / Math.log(1024));
        return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
    }

    /**
     * Debounces a function call
     */
    static debounce<T extends (...args: any[]) => any>(
        func: T,
        wait: number
    ): (...args: Parameters<T>) => void {
        let timeout: NodeJS.Timeout;
        return (...args: Parameters<T>) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(this, args), wait);
        };
    }

    /**
     * Gets relative path from workspace root
     */
    static getRelativePath(filePath: string): string {
        const workspaceRoot = this.getWorkspaceRoot();
        if (!workspaceRoot) {
            return filePath;
        }
        return path.relative(workspaceRoot, filePath);
    }

    /**
     * Checks if a file is a PHP file
     */
    static isPhpFile(filePath: string): boolean {
        return path.extname(filePath).toLowerCase() === '.php';
    }

    /**
     * Checks if a file is an HTML file
     */
    static isHtmlFile(filePath: string): boolean {
        const ext = path.extname(filePath).toLowerCase();
        return ['.html', '.htm'].includes(ext);
    }

    /**
     * Gets the current timestamp in ISO format
     */
    static getCurrentTimestamp(): string {
        return new Date().toISOString();
    }

    /**
     * Logs a message with timestamp
     */
    static log(message: string, channel?: vscode.OutputChannel): void {
        const timestamp = this.getCurrentTimestamp();
        const logMessage = `[${timestamp}] ${message}`;
        
        if (channel) {
            channel.appendLine(logMessage);
        } else {
            console.log(logMessage);
        }
    }
}
