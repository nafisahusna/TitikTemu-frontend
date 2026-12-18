<?php
require __DIR__ . "/config.php";
const LOKASI = [
    "Perpustakaan Pusat",
    "Gedung Sains",
    "Pusat Olahraga",
    "Pusat Mahasiswa",
    "Ruang Kuliah A",
    "Kantin Utama",
];
const STATUS = ["Aktif", "Cocok", "Dikembalikan", "Ditutup"];
$r = $_GET["r"] ?? "";
$m = $_SERVER["REQUEST_METHOD"];
$id = (int) ($_GET["id"] ?? 0);
$b = body();

function teks($b, $k, $min = 0, $max = 255)
{
    $v = trim((string) ($b[$k] ?? ""));
    $n = mb_strlen($v);
    if ($n < $min || $n > $max) {
        fail("Isian '$k' tidak valid (panjang $min-$max karakter)");
    }
    return $v;
}
function cekTelp($t)
{
    if (
        !preg_match('/^(\+62|62|0)8\d{8,11}$/', preg_replace("/[\s-]/", "", $t))
    ) {
        fail("Nomor telepon tidak valid");
    }
}
function cekNim($n)
{
    if (!preg_match('/^\d{8,12}$/', $n)) {
        fail("Nomor mahasiswa harus 8-12 angka");
    }
}
function hapusFoto($p)
{
    if ($p && strpos($p, "uploads/") === 0) {
        $f = dirname(__DIR__) . "/" . $p;
        if (is_file($f)) {
            @unlink($f);
        }
    }
}
function simpanFoto($d)
{
    if (!$d) {
        return null;
    }
    if (!preg_match('#^data:image/(jpeg|png);base64,(.+)$#', $d, $m)) {
        fail("Format foto harus JPG atau PNG");
    }
    $bin = base64_decode($m[2], true);
    if ($bin === false || strlen($bin) > 3 * 1024 * 1024) {
        fail("Foto tidak valid atau lebih dari 3 MB");
    }
    if (!@getimagesizefromstring($bin)) {
        fail("File bukan gambar");
    }
    $dir = dirname(__DIR__) . "/uploads";
    if (!is_dir($dir)) {
        mkdir($dir, 0755, true);
    }
    $n =
        "uploads/" .
        bin2hex(random_bytes(8)) .
        ($m[1] === "png" ? ".png" : ".jpg");
    file_put_contents(dirname(__DIR__) . "/" . $n, $bin);
    return $n;
}
function laporanInput($b)
{
    $jenis = $b["jenis"] ?? "";
    if (!in_array($jenis, ["Hilang", "Ditemukan"], true)) {
        fail("Jenis laporan tidak valid");
    }
    $nama = teks($b, "nama", 3, 120);
    $s = db()->prepare("SELECT id FROM kategori WHERE nama=?");
    $s->execute([trim((string) ($b["kat"] ?? ""))]);
    $kid = $s->fetchColumn();
    if (!$kid) {
        fail("Kategori tidak ditemukan");
    }
    $tgl = (string) ($b["tgl"] ?? "");
    $d = DateTime::createFromFormat("Y-m-d", $tgl);
    if (!$d || $d->format("Y-m-d") !== $tgl || $tgl > date("Y-m-d")) {
        fail("Tanggal tidak valid atau di masa depan");
    }
    $lok = (string) ($b["lok"] ?? "");
    if (!in_array($lok, LOKASI, true)) {
        fail("Lokasi tidak valid");
    }
    $desk = teks($b, "desk", 10, 2000);
    $ciri = trim((string) ($b["ciri"] ?? ""));
    if ($ciri === "-") {
        $ciri = "";
    }
    if (mb_strlen($ciri) > 255) {
        fail("Ciri terlalu panjang");
    }
    $by = teks($b, "by", 3, 100);
    $k = $b["kontak"] ?? [];
    $nim = trim((string) ($k["nim"] ?? ""));
    $tel = trim((string) ($k["telp"] ?? ""));
    $em = trim((string) ($k["email"] ?? ""));
    cekNim($nim);
    cekTelp($tel);
    if (!filter_var($em, FILTER_VALIDATE_EMAIL)) {
        fail("Format email pelapor tidak valid");
    }
    return compact(
        "jenis",
        "nama",
        "kid",
        "tgl",
        "lok",
        "desk",
        "ciri",
        "by",
        "nim",
        "tel",
        "em",
    );
}

try {
    switch ($r) {
        case "me":
            out(me());

        case "register":
            $nama = teks($b, "nama", 3, 100);
            $em = strtolower(trim((string) ($b["email"] ?? "")));
            $pw = (string) ($b["password"] ?? "");
            if (!filter_var($em, FILTER_VALIDATE_EMAIL)) {
                fail("Format email tidak valid");
            }
            if (strlen($pw) < 6) {
                fail("Kata sandi minimal 6 karakter");
            }
            $s = db()->prepare("SELECT 1 FROM users WHERE email=?");
            $s->execute([$em]);
            if ($s->fetch()) {
                fail("Email sudah terdaftar");
            }
            db()
                ->prepare(
                    "INSERT INTO users(nama,email,password_hash,role) VALUES(?,?,?,'user')",
                )
                ->execute([$nama, $em, password_hash($pw, PASSWORD_DEFAULT)]);
            out(["ok" => true], 201);

        case "login":
            $email = strtolower(trim((string) ($b["email"] ?? "")));
            $password = (string) ($b["password"] ?? "");
            $role = (string) ($b["role"] ?? "user");
            if (
                !filter_var($email, FILTER_VALIDATE_EMAIL) ||
                strlen($email) > 120
            ) {
                fail("Masukkan alamat email yang valid");
            }
            $domain = substr(strrchr($email, "@"), 1);
            if (
                !$domain ||
                strpos($domain, ".") === false ||
                !filter_var(
                    $domain,
                    FILTER_VALIDATE_DOMAIN,
                    FILTER_FLAG_HOSTNAME,
                )
            ) {
                fail("Domain email tidak valid");
            }
            if ($password === "") {
                fail("Kata sandi wajib diisi");
            }
            if (!in_array($role, ["user", "admin"], true)) {
                fail("Jenis akun tidak valid");
            }
            $s = db()->prepare("SELECT * FROM users WHERE email=?");
            $s->execute([$email]);
            $u = $s->fetch();
            if ($role === "admin") {
                if (
                    !$u ||
                    $u["role"] !== "admin" ||
                    !password_verify($password, $u["password_hash"])
                ) {
                    fail("Email atau kata sandi Admin salah", 401);
                }
            } else {
                if ($u) {
                    if (
                        $u["role"] !== "user" ||
                        !password_verify($password, $u["password_hash"])
                    ) {
                        fail("Email atau kata sandi salah", 401);
                    }
                } else {
                    $nama = substr($email, 0, strpos($email, "@"));
                    $algo = defined("PASSWORD_ARGON2ID")
                        ? PASSWORD_ARGON2ID
                        : PASSWORD_DEFAULT;
                    try {
                        $q = db()->prepare(
                            "INSERT INTO users(nama,email,password_hash,role) VALUES(?,?,?,'user')",
                        );
                        $q->execute([
                            $nama,
                            $email,
                            password_hash($password, $algo),
                        ]);
                        $s = db()->prepare("SELECT * FROM users WHERE id=?");
                        $s->execute([db()->lastInsertId()]);
                        $u = $s->fetch();
                    } catch (PDOException $e) {
                        if ($e->getCode() !== "23000") {
                            throw $e;
                        }
                        $s = db()->prepare("SELECT * FROM users WHERE email=?");
                        $s->execute([$email]);
                        $u = $s->fetch();
                        if (
                            !$u ||
                            $u["role"] !== "user" ||
                            !password_verify($password, $u["password_hash"])
                        ) {
                            fail("Email atau kata sandi salah", 401);
                        }
                    }
                }
            }
            session_regenerate_id(true);
            $_SESSION["u"] = [
                "id" => (int) $u["id"],
                "nama" => $u["nama"],
                "email" => $u["email"],
                "role" => $u["role"],
            ];
            out($_SESSION["u"]);

        case "logout":
            $_SESSION = [];
            session_destroy();
            out(["ok" => true]);

        case "data":
            $u = need();
            $kat = db()
                ->query("SELECT nama FROM kategori ORDER BY id")
                ->fetchAll(PDO::FETCH_COLUMN);
            $rows = db()
                ->query(
                    "SELECT l.*,k.nama kat FROM laporan l JOIN kategori k ON k.id=l.kategori_id ORDER BY l.tanggal DESC,l.id DESC",
                )
                ->fetchAll();
            $kl = db()
                ->query(
                    "SELECT c.*,u.nama oleh,u.email FROM klaim c JOIN users u ON u.id=c.pengklaim_id ORDER BY c.id",
                )
                ->fetchAll();
            $by = [];
            foreach ($kl as $c) {
                if (
                    $u["role"] === "admin" ||
                    (int) $c["pengklaim_id"] === $u["id"]
                ) {
                    $by[$c["laporan_id"]][] = [
                        "id" => (int) $c["id"],
                        "oleh" => $c["oleh"],
                        "email" => $c["email"],
                        "nim" => $c["nim"],
                        "telp" => $c["telp"],
                        "bukti" => $c["bukti"],
                        "tgl" => substr($c["created_at"], 0, 10),
                        "st" => $c["status"],
                    ];
                }
            }
            $res = [];
            foreach ($rows as $l) {
                $mine = (int) $l["pelapor_id"] === $u["id"];
                $lihat = $mine || $u["role"] === "admin";
                $res[] = [
                    "id" => (int) $l["id"],
                    "jenis" => $l["jenis"],
                    "nama" => $l["nama"],
                    "kat" => $l["kat"],
                    "lok" => $l["lokasi"],
                    "tgl" => $l["tanggal"],
                    "desk" => $l["deskripsi"],
                    "ciri" => $l["ciri"] !== "" ? $l["ciri"] : "-",
                    "foto" => $l["foto"],
                    "st" => $l["status"],
                    "autoCocok" => (bool) $l["auto_cocok"],
                    "by" => $l["nama_pelapor"],
                    "owner" => $mine ? $u["email"] : "",
                    "kontak" => $lihat
                        ? [
                            "nim" => $l["kontak_nim"],
                            "telp" => $l["kontak_telp"],
                            "email" => $l["kontak_email"],
                        ]
                        : null,
                    "klaim" => $by[$l["id"]] ?? [],
                ];
            }
            out(["kategori" => $kat, "laporan" => $res]);

        case "laporan":
            $u = need();
            if ($m === "POST") {
                $x = laporanInput($b);
                $f = simpanFoto($b["foto"] ?? "") ?? "";
                db()
                    ->prepare(
                        "INSERT INTO laporan(jenis,nama,kategori_id,tanggal,lokasi,deskripsi,ciri,foto,pelapor_id,nama_pelapor,kontak_nim,kontak_telp,kontak_email) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)",
                    )
                    ->execute([
                        $x["jenis"],
                        $x["nama"],
                        $x["kid"],
                        $x["tgl"],
                        $x["lok"],
                        $x["desk"],
                        $x["ciri"],
                        $f,
                        $u["id"],
                        $x["by"],
                        $x["nim"],
                        $x["tel"],
                        $x["em"],
                    ]);
                out(["id" => (int) db()->lastInsertId()], 201);
            }
            $s = db()->prepare("SELECT * FROM laporan WHERE id=?");
            $s->execute([$id]);
            $l = $s->fetch();
            if (!$l) {
                fail("Laporan tidak ditemukan", 404);
            }
            if ($u["role"] !== "admin" && (int) $l["pelapor_id"] !== $u["id"]) {
                fail("Anda tidak berhak mengubah laporan ini", 403);
            }
            if ($m === "PUT") {
                $x = laporanInput($b);
                $nf = simpanFoto($b["foto"] ?? "");
                if ($nf) {
                    hapusFoto($l["foto"]);
                }
                db()
                    ->prepare(
                        "UPDATE laporan SET jenis=?,nama=?,kategori_id=?,tanggal=?,lokasi=?,deskripsi=?,ciri=?,foto=?,nama_pelapor=?,kontak_nim=?,kontak_telp=?,kontak_email=? WHERE id=?",
                    )
                    ->execute([
                        $x["jenis"],
                        $x["nama"],
                        $x["kid"],
                        $x["tgl"],
                        $x["lok"],
                        $x["desk"],
                        $x["ciri"],
                        $nf ?? $l["foto"],
                        $x["by"],
                        $x["nim"],
                        $x["tel"],
                        $x["em"],
                        $id,
                    ]);
                out(["id" => $id]);
            }
            if ($m === "DELETE") {
                hapusFoto($l["foto"]);
                db()
                    ->prepare("DELETE FROM laporan WHERE id=?")
                    ->execute([$id]);
                out(["ok" => true]);
            }
            fail("Metode tidak didukung", 405);

        case "status":
            needAdmin();
            $st = (string) ($b["status"] ?? "");
            if ($m !== "PUT" || !in_array($st, STATUS, true)) {
                fail("Status tidak valid");
            }
            if ($id < 1) {
                fail("ID laporan tidak valid");
            }
            $q = db()->prepare(
                "UPDATE laporan SET status=?,auto_cocok=0 WHERE id=?",
            );
            $q->execute([$st, $id]);
            if ($q->rowCount() === 0) {
                $q = db()->prepare("SELECT 1 FROM laporan WHERE id=?");
                $q->execute([$id]);
                if (!$q->fetchColumn()) {
                    fail("Laporan tidak ditemukan", 404);
                }
            }
            out(["ok" => true]);

        case "kategori":
            $u = need();
            if ($m === "POST") {
                $n = teks($b, "nama", 2, 60);
                $s = db()->prepare(
                    "SELECT 1 FROM kategori WHERE LOWER(nama)=LOWER(?)",
                );
                $s->execute([$n]);
                if ($s->fetch()) {
                    fail("Kategori sudah ada");
                }
                db()
                    ->prepare("INSERT INTO kategori(nama) VALUES(?)")
                    ->execute([$n]);
                out(["ok" => true], 201);
            }
            needAdmin();
            if ($m === "PUT") {
                $lama = teks($b, "lama", 1, 60);
                $baru = teks($b, "baru", 2, 60);
                $s = db()->prepare(
                    "SELECT 1 FROM kategori WHERE LOWER(nama)=LOWER(?) AND nama<>?",
                );
                $s->execute([$baru, $lama]);
                if ($s->fetch()) {
                    fail("Kategori sudah ada");
                }
                db()
                    ->prepare("UPDATE kategori SET nama=? WHERE nama=?")
                    ->execute([$baru, $lama]);
                out(["ok" => true]);
            }
            if ($m === "DELETE") {
                $n = teks($b, "nama", 1, 60);
                $s = db()->prepare(
                    "SELECT COUNT(*) FROM laporan l JOIN kategori k ON k.id=l.kategori_id WHERE k.nama=?",
                );
                $s->execute([$n]);
                $c = (int) $s->fetchColumn();
                if ($c > 0) {
                    fail("Kategori dipakai $c laporan, tidak dapat dihapus");
                }
                db()
                    ->prepare("DELETE FROM kategori WHERE nama=?")
                    ->execute([$n]);
                out(["ok" => true]);
            }
            fail("Metode tidak didukung", 405);

        case "klaim":
            $u = need();
            if ($m === "POST") {
                $s = db()->prepare("SELECT * FROM laporan WHERE id=?");
                $s->execute([(int) ($b["laporan_id"] ?? 0)]);
                $l = $s->fetch();
                if (!$l) {
                    fail("Laporan tidak ditemukan", 404);
                }
                if (in_array($l["status"], ["Dikembalikan", "Ditutup"], true)) {
                    fail("Laporan ini sudah selesai");
                }
                if ((int) $l["pelapor_id"] === $u["id"]) {
                    fail("Anda tidak dapat mengklaim laporan sendiri");
                }
                $s = db()->prepare(
                    "SELECT 1 FROM klaim WHERE laporan_id=? AND pengklaim_id=? AND status<>'Ditolak'",
                );
                $s->execute([$l["id"], $u["id"]]);
                if ($s->fetch()) {
                    fail("Anda sudah mengajukan klaim untuk laporan ini");
                }
                $bukti = teks($b, "bukti", 15, 2000);
                $nim = trim((string) ($b["nim"] ?? ""));
                $tel = trim((string) ($b["telp"] ?? ""));
                cekNim($nim);
                cekTelp($tel);
                $pdo = db();
                $pdo->beginTransaction();
                $pdo->prepare(
                    "INSERT INTO klaim(laporan_id,pengklaim_id,nim,telp,bukti) VALUES(?,?,?,?,?)",
                )->execute([$l["id"], $u["id"], $nim, $tel, $bukti]);
                if ($l["status"] === "Aktif") {
                    $pdo->prepare(
                        "UPDATE laporan SET status='Cocok',auto_cocok=1 WHERE id=?",
                    )->execute([$l["id"]]);
                }
                $pdo->commit();
                out(["ok" => true], 201);
            }
            needAdmin();
            if ($m === "PUT") {
                $s = db()->prepare("SELECT * FROM klaim WHERE id=?");
                $s->execute([$id]);
                $k = $s->fetch();
                if (!$k) {
                    fail("Klaim tidak ditemukan", 404);
                }
                $aksi = $b["aksi"] ?? "";
                $pdo = db();
                $pdo->beginTransaction();
                if ($aksi === "setuju") {
                    $pdo->prepare(
                        "UPDATE klaim SET status='Disetujui' WHERE id=?",
                    )->execute([$id]);
                    $pdo->prepare(
                        "UPDATE klaim SET status='Ditolak' WHERE laporan_id=? AND id<>? AND status='Menunggu'",
                    )->execute([$k["laporan_id"], $id]);
                    $pdo->prepare(
                        "UPDATE laporan SET status='Dikembalikan',auto_cocok=0 WHERE id=?",
                    )->execute([$k["laporan_id"]]);
                } elseif ($aksi === "tolak") {
                    $pdo->prepare(
                        "UPDATE klaim SET status='Ditolak' WHERE id=?",
                    )->execute([$id]);
                    $s = $pdo->prepare(
                        "SELECT COUNT(*) FROM klaim WHERE laporan_id=? AND status='Menunggu'",
                    );
                    $s->execute([$k["laporan_id"]]);
                    if ((int) $s->fetchColumn() === 0) {
                        $pdo->prepare(
                            "UPDATE laporan SET status='Aktif',auto_cocok=0 WHERE id=? AND auto_cocok=1 AND status='Cocok'",
                        )->execute([$k["laporan_id"]]);
                    }
                } else {
                    $pdo->rollBack();
                    fail("Aksi tidak valid");
                }
                $pdo->commit();
                out(["ok" => true]);
            }
            fail("Metode tidak didukung", 405);

        default:
            fail("Endpoint tidak ditemukan", 404);
    }
} catch (PDOException $e) {
    error_log($e->getMessage());
    fail(
        "Kesalahan database. Pastikan MySQL menyala dan install.php sudah dijalankan.",
        500,
    );
} catch (Throwable $e) {
    error_log($e->getMessage());
    fail("Kesalahan server", 500);
}
