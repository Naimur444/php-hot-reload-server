<?php
$message = '';
$formData = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $formData = [
        'name' => $_POST['name'] ?? '',
        'email' => $_POST['email'] ?? '',
        'message' => $_POST['message'] ?? '',
        'subscribe' => isset($_POST['subscribe'])
    ];
    
    // Simple validation
    $errors = [];
    if (empty($formData['name'])) {
        $errors[] = 'Name is required';
    }
    if (empty($formData['email']) || !filter_var($formData['email'], FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Valid email is required';
    }
    if (empty($formData['message'])) {
        $errors[] = 'Message is required';
    }
    
    if (empty($errors)) {
        $message = '<div class="success">Thank you! Your message has been received.</div>';
        $formData = []; // Clear form on success
    } else {
        $message = '<div class="error">Please fix the following errors:<ul>';
        foreach ($errors as $error) {
            $message .= "<li>{$error}</li>";
        }
        $message .= '</ul></div>';
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Form Demo - PHP Hot Reload</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>📝 Form Demo</h1>
            <nav>
                <a href="index.php">← Back to Home</a>
            </nav>
        </header>

        <main>
            <section class="form-section">
                <h2>Contact Form</h2>
                <p>This form demonstrates PHP form handling with hot reload. Try submitting the form and making changes to this file!</p>
                
                <?php echo $message; ?>
                
                <form method="POST" class="contact-form">
                    <div class="form-group">
                        <label for="name">Name *</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            value="<?php echo htmlspecialchars($formData['name'] ?? ''); ?>"
                            required
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="email">Email *</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            value="<?php echo htmlspecialchars($formData['email'] ?? ''); ?>"
                            required
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="message">Message *</label>
                        <textarea 
                            id="message" 
                            name="message" 
                            rows="5" 
                            required
                        ><?php echo htmlspecialchars($formData['message'] ?? ''); ?></textarea>
                    </div>
                    
                    <div class="form-group checkbox-group">
                        <label>
                            <input 
                                type="checkbox" 
                                name="subscribe" 
                                <?php echo ($formData['subscribe'] ?? false) ? 'checked' : ''; ?>
                            >
                            Subscribe to newsletter
                        </label>
                    </div>
                    
                    <button type="submit" class="submit-btn">Send Message</button>
                </form>
            </section>

            <section class="request-info">
                <h2>Request Information</h2>
                <div class="info-grid">
                    <div class="info-item">
                        <strong>Method:</strong>
                        <span class="method-<?php echo strtolower($_SERVER['REQUEST_METHOD']); ?>">
                            <?php echo $_SERVER['REQUEST_METHOD']; ?>
                        </span>
                    </div>
                    <div class="info-item">
                        <strong>Content Type:</strong>
                        <span><?php echo $_SERVER['CONTENT_TYPE'] ?? 'Not set'; ?></span>
                    </div>
                    <div class="info-item">
                        <strong>Content Length:</strong>
                        <span><?php echo $_SERVER['CONTENT_LENGTH'] ?? '0'; ?> bytes</span>
                    </div>
                </div>

                <?php if (!empty($_POST)): ?>
                <h3>POST Data</h3>
                <pre class="data-dump"><?php echo htmlspecialchars(print_r($_POST, true)); ?></pre>
                <?php endif; ?>

                <?php if (!empty($_GET)): ?>
                <h3>GET Data</h3>
                <pre class="data-dump"><?php echo htmlspecialchars(print_r($_GET, true)); ?></pre>
                <?php endif; ?>
            </section>
        </main>

        <footer>
            <p>&copy; <?php echo date('Y'); ?> PHP Hot Reload Extension Demo</p>
        </footer>
    </div>

    <script src="js/script.js"></script>
</body>
</html>
