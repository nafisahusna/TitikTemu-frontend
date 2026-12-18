<?php
// Jalankan sekali: http://localhost/TitikTemu/api/install.php
// Hapus atau nonaktifkan file ini setelah instalasi selesai.
require __DIR__ . "/config.php";
header("Content-Type: text/plain; charset=utf-8");

try {
    $sqlFile = __DIR__ . "/../database.sql";
    $sql = file_get_contents($sqlFile);
    if ($sql === false) {
        throw new RuntimeException("File database.sql tidak dapat dibaca.");
    }

    // Gunakan koneksi tanpa memilih database karena database.sql membuat dan memilihnya.
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_EMULATE_PREPARES => true,
        ],
    );
    $sql = preg_replace('/^\s*--.*$/m', "", $sql);
    foreach (
        array_filter(array_map("trim", explode(";", $sql)))
        as $statement
    ) {
        if ($statement !== "") {
            $pdo->exec($statement);
        }
    }
    $pdo->exec("USE `" . str_replace("`", "``", DB_NAME) . "`");

    $users = [
        ["Nafisa Husna", "nafisa@polibatam.ac.id", "123456", "user"],
        ["Safira", "safira@polibatam.ac.id", "123456", "user"],
        ["Rizky Pratama", "rizky@polibatam.ac.id", "123456", "user"],
        ["Dewi Lestari", "dewi@polibatam.ac.id", "123456", "user"],
        ["Nafisa Husna", "admin.nafisa@polibatam.ac.id", "admin123", "admin"],
        ["Safira", "admin.safira@polibatam.ac.id", "admin123", "admin"],
    ];
    $find = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $insert = $pdo->prepare(
        "INSERT INTO users (nama,email,password_hash,role) VALUES (?,?,?,?)",
    );
    foreach ($users as [$name, $email, $password, $role]) {
        $find->execute([$email]);
        if (!$find->fetchColumn()) {
            $insert->execute([
                $name,
                $email,
                password_hash($password, PASSWORD_DEFAULT),
                $role,
            ]);
        }
    }

    echo "Instalasi selesai. Database '" .
        DB_NAME .
        "' dan data contoh siap dipakai.\n";
    echo "Akun mahasiswa: nafisa@polibatam.ac.id / 123456\n";
    echo "Akun admin: admin.nafisa@polibatam.ac.id / admin123\n";
    echo "Hapus/nonaktifkan api/install.php setelah selesai.\n";
} catch (Throwable $e) {
    http_response_code(500);
    error_log($e->getMessage());
    echo "Instalasi gagal. Periksa pengaturan api/config.php, jalankan MySQL, lalu impor database.sql.\n";
}
