#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('📦 Creating VSCode Extension Package...');

// Read package.json
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const extensionName = packageJson.name;
const version = packageJson.version;
const vsixName = `${extensionName}-${version}.vsix`;

console.log(`Extension: ${extensionName} v${version}`);

// Create a temporary directory for packaging
const tempDir = path.join(__dirname, '.vscode-package-temp');
if (fs.existsSync(tempDir)) {
    fs.rmSync(tempDir, { recursive: true, force: true });
}
fs.mkdirSync(tempDir, { recursive: true });

console.log('📁 Copying files...');

// Files and directories to include
const filesToCopy = [
    'package.json',
    'README.md',
    'CHANGELOG.md',
    'LICENSE',
    'out/',
    'examples/',
    'node_modules/'
];

// Copy files
filesToCopy.forEach(file => {
    const srcPath = path.join(__dirname, file);
    const destPath = path.join(tempDir, file);
    
    if (fs.existsSync(srcPath)) {
        if (fs.statSync(srcPath).isDirectory()) {
            copyDirectory(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
        console.log(`  ✓ ${file}`);
    } else {
        console.log(`  ⚠ ${file} (not found, skipping)`);
    }
});

// VSCode expects the package.json to be in extension/ subdirectory
const extensionDir = path.join(tempDir, 'extension');
fs.mkdirSync(extensionDir, { recursive: true });

// Move all files to extension subdirectory
const tempFiles = fs.readdirSync(tempDir);
tempFiles.forEach(file => {
    if (file !== 'extension') {
        const srcPath = path.join(tempDir, file);
        const destPath = path.join(extensionDir, file);
        fs.renameSync(srcPath, destPath);
    }
});

console.log('🗜️ Creating VSIX archive...');

// Create the VSIX file (which is essentially a ZIP file)
try {
    // Use zip command if available
    execSync(`cd "${tempDir}" && zip -r "../${vsixName}" .`, { stdio: 'inherit' });
    console.log(`✅ Successfully created ${vsixName}`);
} catch (error) {
    console.log('⚠️ zip command not available, trying alternative method...');
    
    // Alternative: use Node.js archiver if available, or manual method
    try {
        const archiver = require('archiver');
        const output = fs.createWriteStream(vsixName);
        const archive = archiver('zip', { zlib: { level: 9 } });
        
        output.on('close', () => {
            console.log(`✅ Successfully created ${vsixName} (${archive.pointer()} bytes)`);
            cleanup();
        });
        
        archive.on('error', (err) => {
            throw err;
        });
        
        archive.pipe(output);
        archive.directory(tempDir, false);
        archive.finalize();
        
    } catch (archiverError) {
        console.log('📋 Manual packaging instructions:');
        console.log(`1. Navigate to: ${tempDir}`);
        console.log(`2. Create a ZIP file containing all contents`);
        console.log(`3. Rename the ZIP file to: ${vsixName}`);
        console.log(`4. Move the file to: ${__dirname}`);
        return;
    }
}

// Cleanup
function cleanup() {
    if (fs.existsSync(tempDir)) {
        fs.rmSync(tempDir, { recursive: true, force: true });
    }
}

// Helper function to copy directories recursively
function copyDirectory(src, dest) {
    if (!fs.existsSync(dest)) {
        fs.mkdirSync(dest, { recursive: true });
    }
    
    const entries = fs.readdirSync(src, { withFileTypes: true });
    
    for (const entry of entries) {
        const srcPath = path.join(src, entry.name);
        const destPath = path.join(dest, entry.name);
        
        if (entry.isDirectory()) {
            copyDirectory(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

// Handle cleanup on exit
process.on('exit', cleanup);
process.on('SIGINT', () => {
    cleanup();
    process.exit();
});

console.log('🎉 Packaging complete!');
console.log(`📦 Install with: code --install-extension ${vsixName}`);
