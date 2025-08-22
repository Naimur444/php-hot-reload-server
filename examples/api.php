<?php
header('Content-Type: application/json');

// Simple API endpoint that returns different data based on the request
$method = $_SERVER['REQUEST_METHOD'];
$path = $_SERVER['REQUEST_URI'];
$query = $_GET;

// Parse the path to determine the endpoint
$pathParts = explode('/', trim(parse_url($path, PHP_URL_PATH), '/'));
$endpoint = $pathParts[0] ?? 'default';

$response = [
    'timestamp' => date('c'),
    'method' => $method,
    'endpoint' => $endpoint,
    'success' => true
];

switch ($endpoint) {
    case 'users':
        $response['data'] = [
            ['id' => 1, 'name' => 'John Doe', 'email' => 'john@example.com'],
            ['id' => 2, 'name' => 'Jane Smith', 'email' => 'jane@example.com'],
            ['id' => 3, 'name' => 'Bob Johnson', 'email' => 'bob@example.com']
        ];
        break;
        
    case 'posts':
        $response['data'] = [
            ['id' => 1, 'title' => 'First Post', 'content' => 'This is the first post'],
            ['id' => 2, 'title' => 'Second Post', 'content' => 'This is the second post'],
            ['id' => 3, 'title' => 'Third Post', 'content' => 'This is the third post']
        ];
        break;
        
    case 'status':
        $response['data'] = [
            'server' => 'PHP ' . PHP_VERSION,
            'memory_usage' => memory_get_usage(true),
            'memory_peak' => memory_get_peak_usage(true),
            'uptime' => $_SERVER['REQUEST_TIME'] - $_SERVER['REQUEST_TIME_FLOAT'],
            'load_average' => sys_getloadavg()
        ];
        break;
        
    case 'time':
        $response['data'] = [
            'unix_timestamp' => time(),
            'iso_8601' => date('c'),
            'human_readable' => date('Y-m-d H:i:s'),
            'timezone' => date_default_timezone_get()
        ];
        break;
        
    case 'random':
        $response['data'] = [
            'number' => rand(1, 1000),
            'float' => round(mt_rand() / mt_getrandmax(), 4),
            'boolean' => (bool) rand(0, 1),
            'uuid' => sprintf(
                '%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
                mt_rand(0, 0xffff), mt_rand(0, 0xffff),
                mt_rand(0, 0xffff),
                mt_rand(0, 0x0fff) | 0x4000,
                mt_rand(0, 0x3fff) | 0x8000,
                mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
            )
        ];
        break;
        
    case 'echo':
        $input = null;
        if ($method === 'POST') {
            $input = json_decode(file_get_contents('php://input'), true);
        }
        
        $response['data'] = [
            'method' => $method,
            'headers' => getallheaders(),
            'query_params' => $_GET,
            'post_data' => $_POST,
            'json_input' => $input,
            'server_info' => [
                'remote_addr' => $_SERVER['REMOTE_ADDR'] ?? 'unknown',
                'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? 'unknown',
                'request_time' => $_SERVER['REQUEST_TIME']
            ]
        ];
        break;
        
    default:
        $response['data'] = [
            'message' => 'Welcome to the PHP Hot Reload API Demo!',
            'available_endpoints' => [
                '/api.php/users' => 'Get list of users',
                '/api.php/posts' => 'Get list of posts', 
                '/api.php/status' => 'Get server status',
                '/api.php/time' => 'Get current time information',
                '/api.php/random' => 'Get random data',
                '/api.php/echo' => 'Echo request data back'
            ],
            'usage' => 'Append endpoint name to the URL, e.g., /api.php/users'
        ];
        break;
}

// Add query parameters to response for debugging
if (!empty($query)) {
    $response['query_params'] = $query;
}

// Handle CORS for development
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($method === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Pretty print JSON in development
if (isset($_GET['pretty'])) {
    echo json_encode($response, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
} else {
    echo json_encode($response, JSON_UNESCAPED_SLASHES);
}
?>
