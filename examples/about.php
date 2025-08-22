<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About - PHP Hot Reload Demo</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>📖 About PHP Hot Reload</h1>
            <nav>
                <a href="index.php">← Back to Home</a>
            </nav>
        </header>

        <main>
            <section class="about-content">
                <h2>What is PHP Hot Reload?</h2>
                <p>
                    PHP Hot Reload is a VSCode extension that enhances your PHP development workflow by providing:
                </p>
                
                <ul class="feature-list">
                    <li>🚀 Built-in PHP development server</li>
                    <li>🔥 Automatic browser refresh on file changes</li>
                    <li>📁 Configurable file watching patterns</li>
                    <li>⚙️ Customizable server settings</li>
                    <li>📊 Status bar integration</li>
                </ul>

                <h2>How to Use</h2>
                <ol class="steps-list">
                    <li>Install the PHP Hot Reload extension in VSCode</li>
                    <li>Open a folder containing PHP files</li>
                    <li>Use the command palette: "PHP Hot Reload: Start Server"</li>
                    <li>Start coding - changes will automatically refresh your browser!</li>
                </ol>

                <h2>Configuration</h2>
                <p>You can customize the extension through VSCode settings:</p>
                
                <div class="code-block">
                    <pre><code>{
  "phpHotReload.host": "localhost",
  "phpHotReload.port": 8000,
  "phpHotReload.documentRoot": "",
  "phpHotReload.autoStart": false,
  "phpHotReload.watchPatterns": [
    "**/*.php",
    "**/*.html", 
    "**/*.css",
    "**/*.js"
  ]
}</code></pre>
                </div>

                <h2>Current Session Info</h2>
                <div class="session-info">
                    <p><strong>Session ID:</strong> <?php echo session_id() ?: 'No session started'; ?></p>
                    <p><strong>Request Method:</strong> <?php echo $_SERVER['REQUEST_METHOD']; ?></p>
                    <p><strong>User Agent:</strong> <?php echo $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown'; ?></p>
                    <p><strong>Request Time:</strong> <?php echo date('Y-m-d H:i:s', $_SERVER['REQUEST_TIME']); ?></p>
                </div>
            </section>
        </main>

        <footer>
            <p>&copy; <?php echo date('Y'); ?> PHP Hot Reload Extension Demo</p>
        </footer>
    </div>

    <script src="js/script.js"></script>
</body>
</html>
