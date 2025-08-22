<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PHP Hot Reload Demo</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>🔥 PHP Hot Reload Demo</h1>
            <p>Welcome to the PHP Hot Reload extension demo!</p>
        </header>

        <main>
            <section class="info">
                <h2>Server Information</h2>
                <div class="info-grid">
                    <div class="info-item">
                        <strong>Current Time:</strong>
                        <span><?php echo date('Y-m-d H:i:s'); ?></span>
                    </div>
                    <div class="info-item">
                        <strong>PHP Version:</strong>
                        <span><?php echo PHP_VERSION; ?></span>
                    </div>
                    <div class="info-item">
                        <strong>Server:</strong>
                        <span><?php echo $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown'; ?></span>
                    </div>
                    <div class="info-item">
                        <strong>Document Root:</strong>
                        <span><?php echo $_SERVER['DOCUMENT_ROOT']; ?></span>
                    </div>
                </div>
            </section>

            <section class="demo">
                <h2>Hot Reload Test</h2>
                <p>Try editing this file or the CSS file - the page will automatically refresh!</p>
                
                <div class="test-box">
                    <h3>Random Number</h3>
                    <p class="random-number"><?php echo rand(1, 1000); ?></p>
                    <small>This number changes each time the page reloads</small>
                </div>

                <div class="file-list">
                    <h3>Files in Current Directory</h3>
                    <ul>
                        <?php
                        $files = scandir('.');
                        foreach ($files as $file) {
                            if ($file !== '.' && $file !== '..') {
                                $isDir = is_dir($file);
                                $icon = $isDir ? '📁' : '📄';
                                echo "<li>{$icon} {$file}</li>";
                            }
                        }
                        ?>
                    </ul>
                </div>
            </section>

            <section class="navigation">
                <h2>Navigation</h2>
                <nav>
                    <a href="about.php" class="nav-link">About Page</a>
                    <a href="form.php" class="nav-link">Form Demo</a>
                    <a href="api.php" class="nav-link">API Demo</a>
                </nav>
            </section>
        </main>

        <footer>
            <p>&copy; <?php echo date('Y'); ?> PHP Hot Reload Extension Demo</p>
        </footer>
    </div>

    <script src="js/script.js"></script>
</body>
</html>
