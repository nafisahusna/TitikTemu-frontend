<?php
// ===== Sesuaikan dengan MySQL Anda (default XAMPP: user root, tanpa kata sandi) =====
const DB_HOST = "localhost",
    DB_NAME = "titiktemu",
    DB_USER = "root",
    DB_PASS = "";

session_set_cookie_params(["httponly" => true, "samesite" => "Lax"]);
session_start();
header("Content-Type: application/json; charset=utf-8");

function db()
{
    static $p;
    if (!$p) {
        $p = new PDO(
            "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
            DB_USER,
            DB_PASS,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            ],
        );
    }
    return $p;
}
function out($d, $c = 200)
{
    http_response_code($c);
    echo json_encode($d, JSON_UNESCAPED_UNICODE);
    exit();
}
function fail($m, $c = 400)
{
    out(["error" => $m], $c);
}
function body()
{
    $j = json_decode(file_get_contents("php://input"), true);
    return is_array($j) ? $j : [];
}
function me()
{
    return $_SESSION["u"] ?? null;
}
function need()
{
    $u = me();
    if (!$u) {
        fail("Silakan masuk terlebih dahulu", 401);
    }
    return $u;
}
function needAdmin()
{
    $u = need();
    if ($u["role"] !== "admin") {
        fail("Hanya admin yang boleh melakukan ini", 403);
    }
    return $u;
}
