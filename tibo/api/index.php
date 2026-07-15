<?php
// Router API JSON: produits, variantes, sections + endpoints admin
require_once __DIR__ . '/db.php';

// CORS basique (même domaine recommandé)
if (isset($_SERVER['HTTP_ORIGIN'])) {
    $origin = (string)$_SERVER['HTTP_ORIGIN'];
    $originHost = parse_url($origin, PHP_URL_HOST);
    $host = (string)($_SERVER['HTTP_HOST'] ?? '');
    $host = explode(':', $host)[0];
    if ($originHost && $originHost === $host) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Credentials: true');
    }
} else {
    header('Access-Control-Allow-Origin: *');
}
header('Access-Control-Allow-Headers: Content-Type, X-ADMIN-KEY');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
header('Content-Type: application/json');

if (!empty($_SERVER['PATH_INFO'])) {
    $path = $_SERVER['PATH_INFO'];
} elseif (!empty($_GET['path'])) {
    $path = '/' . ltrim($_GET['path'], '/');
} else {
    $path = '/';
}
if ($path === '' || $path === null) $path = '/';

// Route de santé: expose version PHP, extensions et drivers PDO
if ($path === '/health') {
    echo json_encode([
        'ok' => true,
        'php_version' => PHP_VERSION,
        'extensions' => [
            'pdo' => extension_loaded('pdo'),
            'pdo_mysql' => extension_loaded('pdo_mysql'),
        ],
        'pdo_drivers' => PDO::getAvailableDrivers(),
    ]);
    exit;
}

// Connexion DB protégée (évite sortie HTML en cas d'erreur)
try {
    $pdo = db();
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'DB connection failed', 'detail' => $e->getMessage()]);
    exit;
}
$method = $_SERVER['REQUEST_METHOD'];

// Normaliser le préfixe si placé sous /api/
// Supporte /api/... ET /tibo/tibo/api/index.php/...
if (preg_match('#/api(?:/index\.php)?(.*)#', $path, $m)) {
    $path = $m[1] ?: '/';
}

if (str_starts_with($path, '/admin')) {
    $isHttps =
        (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (isset($_SERVER['HTTP_X_FORWARDED_PROTO']) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https');

    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => $isHttps,
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
    session_start();
}

function json($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit;
}

function getAdminKey(): string {
    $k = getenv('TIBO_ADMIN_KEY');
    if ($k === false || $k === '') $k = getenv('ADMIN_KEY');
    if ($k === false || $k === '') $k = 'Interface-12%';
    return $k;
}

function isAdminAuthenticated(): bool {
    $hdr = $_SERVER['HTTP_X_ADMIN_KEY'] ?? '';
    if ($hdr !== '' && hash_equals(getAdminKey(), $hdr)) return true;
    return !empty($_SESSION['is_admin']);
}

function requireAdmin(): void {
    if (!isAdminAuthenticated()) json(['ok' => false, 'error' => 'Unauthorized'], 401);
}

function getProductBySlug(PDO $pdo, string $slug) {
    $stmt = $pdo->prepare("SELECT id, slug, name, description, category, price_base FROM products WHERE slug = ? AND active = 1");
    $stmt->execute([$slug]);
    return $stmt->fetch();
}

function getVariantsForProduct(PDO $pdo, int $productId) {
    $stmt = $pdo->prepare("SELECT id, code, name, color_hex, price_override, image_main_url, image_thumb_url FROM product_variants WHERE product_id = ? AND active = 1 ORDER BY id");
    $stmt->execute([$productId]);
    $variants = $stmt->fetchAll();
    foreach ($variants as &$v) {
        $st = $pdo->prepare("SELECT size_label, stock_qty FROM product_variant_sizes WHERE variant_id = ? ORDER BY size_label");
        $st->execute([$v['id']]);
        $v['sizes'] = $st->fetchAll();
    }
    return $variants;
}

function getSectionsForProduct(PDO $pdo, int $productId) {
    $stmt = $pdo->prepare("SELECT section_key, title, subtitle, image_url, content_json FROM product_sections WHERE product_id = ? AND active = 1");
    $stmt->execute([$productId]);
    $sections = [];
    foreach ($stmt->fetchAll() as $row) {
        $sections[$row['section_key']] = [
            'title' => $row['title'],
            'subtitle' => $row['subtitle'],
            'image_url' => $row['image_url'],
            'content' => $row['content_json'] ? json_decode($row['content_json'], true) : null,
        ];
    }
    return $sections;
}

// Liste produits
if ($method === 'GET' && $path === '/products') {
    $stmt = $pdo->query("SELECT id, slug, name, category FROM products WHERE active = 1 ORDER BY name");
    json(['ok' => true, 'data' => $stmt->fetchAll()]);
}

// Détails produit (slug)
if ($method === 'GET' && preg_match('#^/products/([a-z0-9_-]+)$#i', $path, $m)) {
    $slug = $m[1];
    $product = getProductBySlug($pdo, $slug);
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);
    $variants = getVariantsForProduct($pdo, (int)$product['id']);
    $sections = getSectionsForProduct($pdo, (int)$product['id']);
    json(['ok' => true, 'product' => $product, 'variants' => $variants, 'sections' => $sections]);
}

function ensureUploadsDir(): string {
    $dir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'public' . DIRECTORY_SEPARATOR . 'uploads';
    if (!is_dir($dir)) {
        @mkdir($dir, 0775, true);
    }
    return $dir;
}

// Admin: enregistrer une section
if ($method === 'POST' && $path === '/admin/sections') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) json(['ok' => false, 'error' => 'Invalid JSON'], 400);

    $slug = trim($input['slug'] ?? '');
    $sectionKey = trim($input['section_key'] ?? '');
    $title = $input['title'] ?? null;
    $subtitle = $input['subtitle'] ?? null;
    $imageUrl = $input['image_url'] ?? null;
    $content = $input['content'] ?? null;

    if ($slug === '' || $sectionKey === '') json(['ok' => false, 'error' => 'Missing slug or section_key'], 400);

    $product = getProductBySlug($pdo, $slug);
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);

    // Upsert section
    $pdo->beginTransaction();
    try {
        // Tenter update d'abord
        $update = $pdo->prepare("
            UPDATE product_sections
               SET title = ?, subtitle = ?, image_url = ?, content_json = ?
             WHERE product_id = ? AND section_key = ?
        ");
        $jsonContent = $content !== null ? json_encode($content, JSON_UNESCAPED_UNICODE) : null;
        $update->execute([$title, $subtitle, $imageUrl, $jsonContent, (int)$product['id'], $sectionKey]);

        if ($update->rowCount() === 0) {
            $insert = $pdo->prepare("
                INSERT INTO product_sections (product_id, section_key, title, subtitle, image_url, content_json, active)
                VALUES (?, ?, ?, ?, ?, ?, 1)
            ");
            $insert->execute([(int)$product['id'], $sectionKey, $title, $subtitle, $imageUrl, $jsonContent]);
        }

        $pdo->commit();
        json(['ok' => true]);
    } catch (Throwable $e) {
        $pdo->rollBack();
        json(['ok' => false, 'error' => $e->getMessage()], 500);
    }
}

// Admin: upload image (gallery / lifestyle / quality / details)
if ($method === 'POST' && $path === '/admin/upload') {
    requireAdmin();

    if (!isset($_FILES['file'])) json(['ok' => false, 'error' => 'No file'], 400);
    $file = $_FILES['file'];
    if ($file['error'] !== UPLOAD_ERR_OK) json(['ok' => false, 'error' => 'Upload error'], 400);
    if ($file['size'] > 5 * 1024 * 1024) json(['ok' => false, 'error' => 'File too large (max 5MB)'], 400);

    $allowed = ['image/jpeg' => '.jpg', 'image/png' => '.png', 'image/webp' => '.webp'];
    $ext = $allowed[$file['type']] ?? null;
    if (!$ext) json(['ok' => false, 'error' => 'Unsupported format (jpg, png, webp)'], 400);

    $uploadsDir = ensureUploadsDir();
    $basename = bin2hex(random_bytes(8)) . $ext;
    $target = $uploadsDir . DIRECTORY_SEPARATOR . $basename;

    if (!move_uploaded_file($file['tmp_name'], $target)) {
        json(['ok' => false, 'error' => 'Failed to move file'], 500);
    }

    // URL publique
    $url = '/uploads/' . $basename;
    json(['ok' => true, 'url' => $url]);
}

// Admin: informations générales du produit
if ($method === 'POST' && $path === '/admin/product') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) json(['ok' => false, 'error' => 'Invalid JSON'], 400);

    $slug = trim($input['slug'] ?? '');
    if ($slug === '') json(['ok' => false, 'error' => 'Missing slug'], 400);

    $product = getProductBySlug($pdo, $slug);
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);

    // Champs attendus
    $name = trim($input['name'] ?? $product['name']);
    $price = isset($input['price']) ? (float)$input['price'] : (float)$product['price_base'];
    $category = trim($input['category'] ?? $product['category']);
    $allowed = ['boots','boots_cadet','sneakers'];
    if (!in_array($category, $allowed, true)) {
        json(['ok' => false, 'error' => 'Invalid category'], 400);
    }
    $currency = $input['currency'] ?? 'Dh';
    $rating = isset($input['rating']) ? (int)$input['rating'] : 0;
    $colors = is_array($input['colors'] ?? null) ? $input['colors'] : [];
    $sizes = is_array($input['sizes'] ?? null) ? $input['sizes'] : [];
    $description_html = $input['description_html'] ?? '';
    $published = (bool)($input['published'] ?? true);

    $pdo->beginTransaction();
    try {
        // Mettre à jour le nom, prix et catégorie dans products
        $upd = $pdo->prepare("UPDATE products SET name = ?, price_base = ?, category = ? WHERE id = ?");
        $upd->execute([$name, $price, $category, (int)$product['id']]);

        // Stocker le reste dans product_sections (section_key=general)
        $content = [
            'currency' => $currency,
            'rating' => $rating,
            'colors' => $colors,
            'sizes' => $sizes,
            'description_html' => $description_html,
            'published' => $published
        ];
        $jsonContent = json_encode($content, JSON_UNESCAPED_UNICODE);

        // Upsert section general
        $update = $pdo->prepare("UPDATE product_sections SET title = ?, content_json = ? WHERE product_id = ? AND section_key = 'general'");
        $update->execute([$name, $jsonContent, (int)$product['id']]);
        if ($update->rowCount() === 0) {
            $insert = $pdo->prepare("INSERT INTO product_sections (product_id, section_key, title, content_json, active) VALUES (?, 'general', ?, ?, 1)");
            $insert->execute([(int)$product['id'], $name, $jsonContent]);
        }

        $pdo->commit();
        json(['ok' => true]);
    } catch (Throwable $e) {
        $pdo->rollBack();
        json(['ok' => false, 'error' => $e->getMessage()], 500);
    }
}

// Admin: liste avis (si table product_reviews créée)
if ($method === 'GET' && $path === '/admin/reviews') {
    requireAdmin();

    $slug = trim($_GET['slug'] ?? '');
    $product = $slug ? getProductBySlug($pdo, $slug) : null;
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);

    $stmt = $pdo->prepare("SELECT id, reviewer_name, rating, comment, date, avatar_url, approved FROM product_reviews WHERE product_id = ? ORDER BY id DESC");
    $stmt->execute([(int)$product['id']]);
    json(['ok' => true, 'data' => $stmt->fetchAll()]);
}

// Admin: créer/éditer un avis
if ($method === 'POST' && $path === '/admin/review') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) json(['ok' => false, 'error' => 'Invalid JSON'], 400);

    $slug = trim($input['slug'] ?? '');
    $product = $slug ? getProductBySlug($pdo, $slug) : null;
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);

    $name = trim($input['name'] ?? '');
    $rating = (int)($input['rating'] ?? 0);
    $comment = trim($input['comment'] ?? '');
    $date = trim($input['date'] ?? date('Y-m-d'));
    $avatar_url = $input['avatar_url'] ?? null;
    $approved = (bool)($input['approved'] ?? false);

    $ins = $pdo->prepare("INSERT INTO product_reviews (product_id, reviewer_name, rating, comment, date, avatar_url, approved) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $ins->execute([(int)$product['id'], $name, $rating, $comment, $date, $avatar_url, $approved ? 1 : 0]);

    json(['ok' => true]);
}

// Admin: modérer un avis
if ($method === 'POST' && $path === '/admin/review/moderate') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    $id = (int)($input['id'] ?? 0);
    $approved = (bool)($input['approved'] ?? false);
    if ($id <= 0) json(['ok' => false, 'error' => 'Invalid id'], 400);

    $upd = $pdo->prepare("UPDATE product_reviews SET approved = ? WHERE id = ?");
    $upd->execute([$approved ? 1 : 0, $id]);
    json(['ok' => true]);
}

// Admin: créer/mettre à jour une variante
if ($method === 'POST' && $path === '/admin/variant') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) json(['ok' => false, 'error' => 'Invalid JSON'], 400);

    $slug = trim($input['slug'] ?? '');
    if ($slug === '') json(['ok' => false, 'error' => 'Missing slug'], 400);
    $product = getProductBySlug($pdo, $slug);
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);

    $id = isset($input['id']) ? (int)$input['id'] : 0;
    $code = trim($input['code'] ?? '');
    $name = trim($input['name'] ?? '');
    $price_override = isset($input['price_override']) ? (float)$input['price_override'] : null;
    $image_main_url = $input['image_main_url'] ?? null;
    $image_thumb_url = $input['image_thumb_url'] ?? null;
    $active = (bool)($input['active'] ?? true);

    if ($code === '' || $name === '') json(['ok' => false, 'error' => 'Missing code or name'], 400);

    if ($id > 0) {
        // Vérifier l’appartenance
        $st = $pdo->prepare("SELECT id FROM product_variants WHERE id = ? AND product_id = ?");
        $st->execute([$id, (int)$product['id']]);
        if (!$st->fetch()) json(['ok' => false, 'error' => 'Variant not found'], 404);

        $upd = $pdo->prepare("UPDATE product_variants SET code = ?, name = ?, price_override = ?, image_main_url = ?, image_thumb_url = ?, active = ? WHERE id = ?");
        $upd->execute([$code, $name, $price_override, $image_main_url, $image_thumb_url, $active ? 1 : 0, $id]);
        json(['ok' => true, 'id' => $id]);
    } else {
        $ins = $pdo->prepare("INSERT INTO product_variants (product_id, code, name, price_override, image_main_url, image_thumb_url, active) VALUES (?, ?, ?, ?, ?, ?, ?)");
        $ins->execute([(int)$product['id'], $code, $name, $price_override, $image_main_url, $image_thumb_url, $active ? 1 : 0]);
        json(['ok' => true, 'id' => (int)$pdo->lastInsertId()]);
    }
}

// Admin: supprimer une variante
if ($method === 'POST' && $path === '/admin/variant/delete') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    $slug = trim($input['slug'] ?? '');
    $id = (int)($input['id'] ?? 0);
    if ($slug === '' || $id <= 0) json(['ok' => false, 'error' => 'Missing slug or id'], 400);

    $product = getProductBySlug($pdo, $slug);
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);

    // Vérifier variante
    $st = $pdo->prepare("SELECT id FROM product_variants WHERE id = ? AND product_id = ?");
    $st->execute([$id, (int)$product['id']]);
    if (!$st->fetch()) json(['ok' => false, 'error' => 'Variant not found'], 404);

    $pdo->beginTransaction();
    try {
        $pdo->prepare("DELETE FROM product_variant_sizes WHERE variant_id = ?")->execute([$id]);
        $pdo->prepare("DELETE FROM product_variants WHERE id = ?")->execute([$id]);
        $pdo->commit();
        json(['ok' => true]);
    } catch (Throwable $e) {
        $pdo->rollBack();
        json(['ok' => false, 'error' => $e->getMessage()], 500);
    }
}

// ─── STOCK ───────────────────────────────────────────────
// Admin: modifier le stock d'une taille
if ($method === 'POST' && $path === '/admin/stock') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) json(['ok' => false, 'error' => 'Invalid JSON'], 400);

    $variant_id = (int)($input['variant_id'] ?? 0);
    $size_label = trim($input['size_label'] ?? '');
    $stock_qty  = (int)($input['stock_qty'] ?? 0);

    if ($variant_id <= 0 || $size_label === '') {
        json(['ok' => false, 'error' => 'Missing variant_id or size_label'], 400);
    }

    // Upsert : update si existe, insert sinon
    $upd = $pdo->prepare("UPDATE product_variant_sizes SET stock_qty = ? WHERE variant_id = ? AND size_label = ?");
    $upd->execute([$stock_qty, $variant_id, $size_label]);

    if ($upd->rowCount() === 0) {
        $ins = $pdo->prepare("INSERT INTO product_variant_sizes (variant_id, size_label, stock_qty) VALUES (?, ?, ?)");
        $ins->execute([$variant_id, $size_label, $stock_qty]);
    }

    json(['ok' => true]);
}

// Admin: voir tout le stock d'un produit
if ($method === 'GET' && $path === '/admin/stock') {
    requireAdmin();

    $slug = trim($_GET['slug'] ?? '');
    if ($slug === '') json(['ok' => false, 'error' => 'Missing slug'], 400);

    $product = getProductBySlug($pdo, $slug);
    if (!$product) json(['ok' => false, 'error' => 'Product not found'], 404);

    $stmt = $pdo->prepare("
        SELECT pv.id as variant_id, pv.name as variant_name, pv.code,
               pvs.size_label, pvs.stock_qty
        FROM product_variants pv
        LEFT JOIN product_variant_sizes pvs ON pvs.variant_id = pv.id
        WHERE pv.product_id = ? AND pv.active = 1
        ORDER BY pv.id, pvs.size_label
    ");
    $stmt->execute([(int)$product['id']]);
    json(['ok' => true, 'data' => $stmt->fetchAll()]);
}

// ─── COMMANDES ───────────────────────────────────────────
// Public: créer une commande
if ($method === 'POST' && $path === '/orders') {
    $input = json_decode(file_get_contents('php://input'), true);
    if (!is_array($input)) json(['ok' => false, 'error' => 'Invalid JSON'], 400);

    $customer_name    = trim($input['customer_name'] ?? '');
    $phone            = trim($input['phone'] ?? '');
    $delivery_address = trim($input['delivery_address'] ?? '');
    $items            = $input['items'] ?? [];

    if ($customer_name === '' || $phone === '') {
        json(['ok' => false, 'error' => 'Nom et téléphone obligatoires'], 400);
    }
    if (empty($items)) {
        json(['ok' => false, 'error' => 'Panier vide'], 400);
    }

    // Générer numéro de commande unique
    $order_number = 'TB-' . strtoupper(bin2hex(random_bytes(4)));

    $pdo->beginTransaction();
    try {
        $total = 0;

        // Insérer la commande
        $stmt = $pdo->prepare("
            INSERT INTO orders (order_number, customer_name, phone, delivery_address, status, total_amount)
            VALUES (?, ?, ?, ?, 'pending', 0)
        ");
        $stmt->execute([$order_number, $customer_name, $phone, $delivery_address]);
        $order_id = (int)$pdo->lastInsertId();

        // Insérer les articles
        foreach ($items as $item) {
            $product_id  = (int)($item['product_id'] ?? 0);
            $variant_id  = (int)($item['variant_id'] ?? 0);
            $variant_code= trim($item['variant_code'] ?? '');
            $product_name= trim($item['product_name'] ?? '');
            $size_label  = trim($item['size_label'] ?? '');
            $unit_price  = (float)($item['unit_price'] ?? 0);
            $quantity    = (int)($item['quantity'] ?? 1);
            $line_total  = $unit_price * $quantity;
            $total      += $line_total;

            $ins = $pdo->prepare("
                INSERT INTO order_items (order_id, product_id, variant_id, variant_code, product_name, size_label, unit_price, quantity, line_total)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            $ins->execute([$order_id, $product_id, $variant_id, $variant_code, $product_name, $size_label, $unit_price, $quantity, $line_total]);

            // Décrémenter le stock
            $pdo->prepare("
                UPDATE product_variant_sizes
                SET stock_qty = GREATEST(0, stock_qty - ?)
                WHERE variant_id = ? AND size_label = ?
            ")->execute([$quantity, $variant_id, $size_label]);
        }

        // Mettre à jour le total
        $pdo->prepare("UPDATE orders SET total_amount = ? WHERE id = ?")->execute([$total, $order_id]);

        $pdo->commit();
        json(['ok' => true, 'order_number' => $order_number, 'order_id' => $order_id, 'total' => $total]);

    } catch (Throwable $e) {
        $pdo->rollBack();
        json(['ok' => false, 'error' => $e->getMessage()], 500);
    }
}

// Admin: liste des commandes
if ($method === 'GET' && $path === '/admin/orders') {
    requireAdmin();

    $status = trim($_GET['status'] ?? '');
    $limit  = min((int)($_GET['limit'] ?? 50), 100);

    if ($status !== '') {
        $stmt = $pdo->prepare("SELECT * FROM orders WHERE status = ? ORDER BY created_at DESC LIMIT ?");
        $stmt->execute([$status, $limit]);
    } else {
        $stmt = $pdo->prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT ?");
        $stmt->execute([$limit]);
    }

    $orders = $stmt->fetchAll();

    // Ajouter les articles pour chaque commande
    foreach ($orders as &$order) {
        $items = $pdo->prepare("SELECT * FROM order_items WHERE order_id = ?");
        $items->execute([(int)$order['id']]);
        $order['items'] = $items->fetchAll();
    }

    json(['ok' => true, 'data' => $orders]);
}

// Admin: détail d'une commande
if ($method === 'GET' && preg_match('#^/admin/orders/(\d+)$#', $path, $m)) {
    requireAdmin();

    $order_id = (int)$m[1];
    $stmt = $pdo->prepare("SELECT * FROM orders WHERE id = ?");
    $stmt->execute([$order_id]);
    $order = $stmt->fetch();
    if (!$order) json(['ok' => false, 'error' => 'Order not found'], 404);

    $items = $pdo->prepare("SELECT * FROM order_items WHERE order_id = ?");
    $items->execute([$order_id]);
    $order['items'] = $items->fetchAll();

    json(['ok' => true, 'data' => $order]);
}

// Admin: changer le statut d'une commande
if ($method === 'POST' && $path === '/admin/orders/status') {
    requireAdmin();

    $input = json_decode(file_get_contents('php://input'), true);
    $order_id = (int)($input['order_id'] ?? 0);
    $status   = trim($input['status'] ?? '');

    $allowed_statuses = ['pending', 'confirmed', 'shipped', 'cancelled'];
    if ($order_id <= 0 || !in_array($status, $allowed_statuses, true)) {
        json(['ok' => false, 'error' => 'order_id ou status invalide'], 400);
    }

    $upd = $pdo->prepare("UPDATE orders SET status = ? WHERE id = ?");
    $upd->execute([$status, $order_id]);

    if ($upd->rowCount() === 0) json(['ok' => false, 'error' => 'Commande introuvable'], 404);

    json(['ok' => true]);
}
// Admin: statistiques dashboard
if ($method === 'GET' && $path === '/admin/stats') {
    requireAdmin();

    // Total commandes
    $totalOrders = $pdo->query("SELECT COUNT(*) FROM orders")->fetchColumn();
    
    // Chiffre d'affaires total
    $totalRevenue = $pdo->query("SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE status != 'cancelled'")->fetchColumn();
    
    // Commandes par statut
    $byStatus = $pdo->query("SELECT status, COUNT(*) as count FROM orders GROUP BY status")->fetchAll();
    
    // Commandes aujourd'hui
    $todayOrders = $pdo->query("SELECT COUNT(*) FROM orders WHERE DATE(created_at) = CURDATE()")->fetchColumn();
    
    // Revenu aujourd'hui
    $todayRevenue = $pdo->query("SELECT COALESCE(SUM(total_amount), 0) FROM orders WHERE DATE(created_at) = CURDATE() AND status != 'cancelled'")->fetchColumn();
    
    // Top produits vendus
    $topProducts = $pdo->query("
        SELECT oi.product_name, SUM(oi.quantity) as total_qty, SUM(oi.line_total) as total_revenue
        FROM order_items oi
        JOIN orders o ON o.id = oi.order_id
        WHERE o.status != 'cancelled'
        GROUP BY oi.product_name
        ORDER BY total_qty DESC
        LIMIT 5
    ")->fetchAll();
    
    // Commandes récentes
    $recentOrders = $pdo->query("
        SELECT o.id, o.order_number, o.customer_name, o.phone, o.status, o.total_amount, o.created_at,
               COUNT(oi.id) as items_count
        FROM orders o
        LEFT JOIN order_items oi ON oi.order_id = o.id
        GROUP BY o.id
        ORDER BY o.created_at DESC
        LIMIT 10
    ")->fetchAll();

    json([
        'ok' => true,
        'data' => [
            'total_orders'   => (int)$totalOrders,
            'total_revenue'  => (float)$totalRevenue,
            'today_orders'   => (int)$todayOrders,
            'today_revenue'  => (float)$todayRevenue,
            'by_status'      => $byStatus,
            'top_products'   => $topProducts,
            'recent_orders'  => $recentOrders,
        ]
    ]);
}
// Fallback 404
json(['ok' => false, 'error' => 'Not Found'], 404);
