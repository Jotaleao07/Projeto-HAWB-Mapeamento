<?php
// Router para `php -S` no lugar do artisan serve (evita mojibake de caminho acentuado).
$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

if ($path !== '/' && file_exists(__DIR__ . '/public' . $path) && !is_dir(__DIR__ . '/public' . $path)) {
    return false; // arquivo estático (css/js/img) — deixa o próprio servidor servir
}

require __DIR__ . '/public/index.php';
