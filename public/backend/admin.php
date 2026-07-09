<?php
// backend/admin.php
session_start();
require_once 'config.php';

// Auth Check
$isAuthenticated = isset($_SESSION['aeon_admin']) && $_SESSION['aeon_admin'] === true;
$error = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['password'])) {
    if ($_POST['password'] === $ADMIN_PASSWORD && !empty($ADMIN_PASSWORD)) {
        $_SESSION['aeon_admin'] = true;
        header('Location: admin.php');
        exit;
    } else {
        $error = 'Invalid password.';
    }
}

if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: admin.php');
    exit;
}

// ─── LOGIN SCREEN ──────────────────────────────────────────────────────────
if (!$isAuthenticated) {
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AEON Admin - Login</title>
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { margin: 0; min-height: 100vh; background: #0a1628; color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .bg-glow { position: absolute; width: 40vw; height: 40vw; max-width: 500px; max-height: 500px; border-radius: 50%; background: radial-gradient(circle, rgba(226,255,102,0.06) 0%, transparent 70%); pointer-events: none; }
        .login-box { position: relative; z-index: 1; width: 100%; max-width: 400px; padding: 0 20px; }
        .logo { text-align: center; margin-bottom: 48px; }
        .logo h1 { font-size: 32px; font-weight: 700; letter-spacing: 0.15em; margin: 0; }
        .logo p { font-size: 11px; letter-spacing: 0.2em; color: rgba(255,255,255,0.25); text-transform: uppercase; margin: 4px 0 0; }
        .card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); border-radius: 24px; padding: 36px 28px; backdrop-filter: blur(20px); }
        label { display: block; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.3); margin-bottom: 10px; }
        input { width: 100%; background: rgba(255,255,255,0.06); border: 1.5px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 14px 18px; font-size: 14px; color: #fff; outline: none; font-family: inherit; transition: border-color 0.2s; box-sizing: border-box; }
        input:focus { border-color: rgba(255,255,255,0.2); }
        .error { color: #e74c3c; font-size: 12px; margin-top: 8px; }
        button { width: 100%; margin-top: 20px; background: #E2FF66; color: #1C355E; border: none; border-radius: 9999px; padding: 14px 0; font-weight: 700; font-size: 13px; letter-spacing: 0.08em; text-transform: uppercase; cursor: pointer; font-family: inherit; transition: transform 0.1s; }
        button:hover { transform: scale(1.02); }
        button:active { transform: scale(0.98); }
    </style>
</head>
<body>
    <div class="bg-glow"></div>
    <div class="login-box">
        <div class="logo">
            <h1>AEON</h1>
            <p>Admin Console</p>
        </div>
        <form method="POST" class="card">
            <label>Password</label>
            <input type="password" name="password" placeholder="Enter admin password" autofocus required>
            <?php if ($error): ?><div class="error"><?= htmlspecialchars($error) ?></div><?php endif; ?>
            <button type="submit">Access Dashboard</button>
        </form>
    </div>
</body>
</html>
<?php
    exit;
}

// ─── DASHBOARD LOGIC ───────────────────────────────────────────────────────
$dataDir = __DIR__ . "/data";
$dataFile = $dataDir . "/orders.json";
$orders = file_exists($dataFile) ? json_decode(file_get_contents($dataFile), true) : [];
$orders = is_array($orders) ? $orders : [];

$message = '';

// Handle Verification
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action']) && $_POST['action'] === 'verify') {
    $orderIdToVerify = $_POST['orderId'] ?? '';
    $orderIndex = null;
    
    foreach ($orders as $index => $order) {
        if ($order['orderId'] === $orderIdToVerify) {
            $orderIndex = $index;
            break;
        }
    }

    if ($orderIndex !== null && $orders[$orderIndex]['status'] === 'pending') {
        
        // Send email
        $verificationEmailSent = false;
        if ($RESEND_API_KEY && $RESEND_FROM_EMAIL) {
            $orderData = $orders[$orderIndex];
            $html = <<<HTML
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background-color:#F8F7F4;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;padding:40px 20px;">
    <div style="text-align:center;padding:32px 0 24px;">
      <div style="font-size:28px;font-weight:700;letter-spacing:0.15em;color:#1C355E;">AEON</div>
      <div style="font-size:11px;letter-spacing:0.2em;color:rgba(28,53,94,0.35);margin-top:4px;text-transform:uppercase;">Medical Verification</div>
    </div>
    <div style="background:#ffffff;border-radius:24px;padding:40px 32px;margin-bottom:20px;">
      <div style="text-align:center;margin-bottom:24px;">
        <div style="width:56px;height:56px;border-radius:50%;background:#1C355E;display:inline-flex;align-items:center;justify-content:center;">
          <span style="font-size:24px;line-height:1;">🩺</span>
        </div>
      </div>
      <h1 style="font-family:Georgia,'Times New Roman',serif;font-size:24px;font-style:italic;color:#1C355E;text-align:center;margin:0 0 8px;letter-spacing:-0.03em;">
        Verification required, {$orderData['customer']['firstName']}.
      </h1>
      <p style="font-size:14px;color:rgba(28,53,94,0.5);text-align:center;margin:0 0 32px;line-height:1.6;">
        Your application <strong>{$orderData['orderId']}</strong> has been reviewed and is moving forward.<br>
        Please complete a short medical verification to proceed.
      </p>
      <div style="text-align:center;margin-bottom:20px;">
        <a href="#" style="display:inline-block;background:#E2FF66;color:#1C355E;font-size:14px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none;padding:16px 48px;border-radius:999px;">
          Complete Verification
        </a>
      </div>
    </div>
  </div>
</body>
</html>
HTML;
            // Basic curl/file_get_contents for post
            $options = [
                "http" => [
                    "header"  => implode("\r\n", [
                        "Content-Type: application/json",
                        "Authorization: Bearer {$RESEND_API_KEY}"
                    ]),
                    "method"  => "POST",
                    "content" => json_encode([
                        "from" => $RESEND_FROM_EMAIL,
                        "to" => [$orderData['customer']['email']],
                        "subject" => "Action Required: Medical Verification — {$orderData['orderId']} | AEON",
                        "html" => $html
                    ]),
                    "ignore_errors" => true
                ]
            ];
            $context  = stream_context_create($options);
            $result = @file_get_contents("https://api.resend.com/emails", false, $context);
            $status_line = $http_response_header[0] ?? '';
            preg_match('{HTTP\/\S*\s(\d{3})}', $status_line, $match);
            $status = (int)($match[1] ?? 500);
            $verificationEmailSent = ($status >= 200 && $status < 300);
        }

        // Update Order
        $orders[$orderIndex]['status'] = 'verified';
        $orders[$orderIndex]['verifiedAt'] = date("c");
        $orders[$orderIndex]['verificationEmailSent'] = $verificationEmailSent;
        
        file_put_contents($dataFile, json_encode($orders, JSON_PRETTY_PRINT));
        $message = "Order $orderIdToVerify verified successfully.";
    }
}

// Stats
$stats = ['total' => count($orders), 'pending' => 0, 'verified' => 0, 'approved' => 0, 'revenue' => 0];
foreach ($orders as $o) {
    $stats[$o['status']]++;
    $stats['revenue'] += $o['total'];
}

// Filters
$search = $_GET['search'] ?? '';
$statusFilter = $_GET['status'] ?? 'all';

$filteredOrders = array_filter($orders, function($o) use ($search, $statusFilter) {
    if ($statusFilter !== 'all' && $o['status'] !== $statusFilter) return false;
    if ($search) {
        $q = strtolower($search);
        return strpos(strtolower($o['orderId']), $q) !== false ||
               strpos(strtolower($o['customer']['firstName']), $q) !== false ||
               strpos(strtolower($o['customer']['lastName']), $q) !== false ||
               strpos(strtolower($o['customer']['email']), $q) !== false;
    }
    return true;
});

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AEON Admin Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { margin: 0; min-height: 100vh; background: #0f1f38; color: #fff; font-family: 'Plus Jakarta Sans', sans-serif; }
        header { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; border-bottom: 1px solid rgba(255,255,255,0.06); background: rgba(10,22,40,0.8); backdrop-filter: blur(20px); position: sticky; top: 0; z-index: 100; }
        .logo-wrap { display: flex; align-items: center; gap: 16px; }
        .logo-wrap span:first-child { font-size: 20px; font-weight: 700; letter-spacing: 0.12em; }
        .badge-sm { font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255,255,255,0.2); padding: 4px 10px; border-radius: 6px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.06); }
        .btn { background: rgba(255,255,255,0.06); color: rgba(255,255,255,0.8); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 8px 16px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: inherit; text-decoration: none; display: inline-block; transition: background 0.2s; }
        .btn:hover { background: rgba(255,255,255,0.1); }
        .btn-lime { background: #E2FF66; color: #1C355E; border: none; font-weight: 700; }
        .btn-lime:hover { background: #d4f54e; }
        main { padding: 32px; max-width: 1400px; margin: 0 auto; }
        .stats { display: flex; gap: 16px; margin-bottom: 32px; flex-wrap: wrap; }
        .stat-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 20px; padding: 24px 20px; flex: 1; min-width: 160px; }
        .stat-label { display: flex; align-items: center; gap: 8px; margin-bottom: 12px; font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.3); }
        .stat-val { font-size: 28px; font-weight: 800; font-family: 'Instrument Serif', serif; font-style: italic; }
        .filters { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; align-items: center; }
        .search-input { flex: 1; min-width: 250px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; padding: 12px 18px; font-size: 13px; color: #fff; outline: none; }
        .filter-tabs { display: flex; gap: 6px; }
        .tab { background: rgba(255,255,255,0.04); color: rgba(255,255,255,0.4); border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 8px 16px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; cursor: pointer; text-decoration: none; }
        .tab.active { background: rgba(226,255,102,0.15); color: #E2FF66; border-color: rgba(226,255,102,0.3); }
        .table-wrap { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 24px; overflow: hidden; }
        .table-header { display: grid; grid-template-columns: 140px 1fr 1.2fr 120px 80px 120px 100px 100px; padding: 14px 24px; gap: 12px; border-bottom: 1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.02); }
        .table-header span { font-size: 10px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.25); }
        .table-row { display: grid; grid-template-columns: 140px 1fr 1.2fr 120px 80px 120px 100px 100px; padding: 16px 24px; gap: 12px; align-items: center; border-bottom: 1px solid rgba(255,255,255,0.06); transition: background 0.15s; }
        .table-row:hover { background: rgba(255,255,255,0.03); }
        .status { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; }
        .status.pending { background: rgba(255,183,77,0.15); color: #FFB74D; border: 1px solid rgba(255,183,77,0.3); }
        .status.verified { background: rgba(100,181,246,0.15); color: #64B5F6; border: 1px solid rgba(100,181,246,0.3); }
        .status.approved { background: rgba(129,199,132,0.15); color: #81C784; border: 1px solid rgba(129,199,132,0.3); }
        .msg { background: rgba(129,199,132,0.15); color: #81C784; padding: 12px 20px; border-radius: 12px; margin-bottom: 24px; font-size: 13px; font-weight: 600; }
    </style>
</head>
<body>
    <header>
        <div class="logo-wrap">
            <span>AEON</span>
            <span class="badge-sm">Admin</span>
        </div>
        <div style="display:flex;gap:12px;">
            <a href="admin.php" class="btn">↻ Refresh</a>
            <a href="?logout=1" class="btn" style="background:transparent;border:none;">Sign out</a>
        </div>
    </header>

    <main>
        <?php if ($message): ?><div class="msg"><?= htmlspecialchars($message) ?></div><?php endif; ?>

        <div class="stats">
            <div class="stat-card"><div class="stat-label"><span>📦</span> Total Orders</div><div class="stat-val"><?= $stats['total'] ?></div></div>
            <div class="stat-card"><div class="stat-label"><span>⏳</span> Pending</div><div class="stat-val" style="color:#FFB74D;"><?= $stats['pending'] ?></div></div>
            <div class="stat-card"><div class="stat-label"><span>✅</span> Verified</div><div class="stat-val" style="color:#64B5F6;"><?= $stats['verified'] ?></div></div>
            <div class="stat-card"><div class="stat-label"><span>🎉</span> Approved</div><div class="stat-val" style="color:#81C784;"><?= $stats['approved'] ?></div></div>
            <div class="stat-card"><div class="stat-label"><span>💰</span> Revenue</div><div class="stat-val" style="color:#E2FF66;">$<?= number_format($stats['revenue'], 2) ?></div></div>
        </div>

        <form class="filters" method="GET">
            <input type="hidden" name="status" value="<?= htmlspecialchars($statusFilter) ?>">
            <input type="text" name="search" class="search-input" placeholder="Search by name, email, order ID..." value="<?= htmlspecialchars($search) ?>">
            <div class="filter-tabs">
                <a href="?status=all&search=<?= urlencode($search) ?>" class="tab <?= $statusFilter==='all'?'active':'' ?>">All</a>
                <a href="?status=pending&search=<?= urlencode($search) ?>" class="tab <?= $statusFilter==='pending'?'active':'' ?>">Pending</a>
                <a href="?status=verified&search=<?= urlencode($search) ?>" class="tab <?= $statusFilter==='verified'?'active':'' ?>">Verified</a>
            </div>
            <button type="submit" style="display:none;"></button>
        </form>

        <div class="table-wrap">
            <div class="table-header">
                <span>Order ID</span><span>Customer</span><span>Email</span><span>Phone</span><span>Items</span><span>Total</span><span>Status</span><span>Action</span>
            </div>
            <?php if (empty($filteredOrders)): ?>
                <div style="padding: 60px; text-align: center; color: rgba(255,255,255,0.2); font-size: 14px;">No orders found.</div>
            <?php else: ?>
                <?php foreach ($filteredOrders as $o): ?>
                    <div class="table-row">
                        <span style="font-size:12px; font-weight:700; color:#E2FF66;"><?= htmlspecialchars($o['orderId']) ?></span>
                        <span style="font-size:13px; color:rgba(255,255,255,0.8);"><?= htmlspecialchars($o['customer']['firstName'] . ' ' . $o['customer']['lastName']) ?></span>
                        <span style="font-size:12px; color:rgba(255,255,255,0.4);"><?= htmlspecialchars($o['customer']['email']) ?></span>
                        <span style="font-size:12px; color:rgba(255,255,255,0.35);"><?= htmlspecialchars($o['customer']['phone']) ?></span>
                        <span style="font-size:12px; color:rgba(255,255,255,0.4);"><?= count($o['items']) ?> items</span>
                        <span style="font-size:14px; font-weight:700; font-family:'Instrument Serif', serif; font-style:italic;">$<?= number_format($o['total'], 2) ?></span>
                        <span class="status <?= htmlspecialchars($o['status']) ?>"><?= htmlspecialchars($o['status']) ?></span>
                        <span>
                            <?php if ($o['status'] === 'pending'): ?>
                            <form method="POST" style="margin:0;">
                                <input type="hidden" name="action" value="verify">
                                <input type="hidden" name="orderId" value="<?= htmlspecialchars($o['orderId']) ?>">
                                <button type="submit" class="btn btn-lime" style="padding: 6px 12px; font-size: 10px; margin: 0; width: auto;" onclick="return confirm('Send verification email to <?= htmlspecialchars($o['customer']['firstName']) ?>?');">Verify</button>
                            </form>
                            <?php endif; ?>
                        </span>
                    </div>
                <?php endforeach; ?>
            <?php endif; ?>
        </div>
    </main>
</body>
</html>
