# Proyek PBL - TitikTemu

TitikTemu adalah aplikasi untuk melaporkan barang hilang dan barang temuan di Politeknik Negeri Batam. Lewat aplikasi ini, mahasiswa bisa membuat laporan dan mencari barang dengan lebih mudah.

**Ketua Kelompok:** Syafira Hayatul Husna  
**Anggota Kelompok:** R. Nafisa Nayla Husna

## Live Preview

[Buka Live Preview TitikTemu](https://nafisahusna.github.io/TitikTemu-frontend/).

> Link ini hanya untuk preview frontend. Database MySQL tetap berjalan di server lokal.

## Fitur utama

- Masuk dengan email pribadi atau email kampus.
- Membuat laporan barang hilang atau temuan, lengkap dengan foto.
- Admin dapat mengelola kategori dan laporan.
- Mencari laporan dengan filter kategori, lokasi, jenis, dan status.

## Teknologi

HTML, CSS, JavaScript, PHP Native, MySQL, dan GitHub Actions.

## Menjalankan di lokal

1. Jalankan Apache dan MySQL lewat Laragon atau XAMPP.
2. Buka phpMyAdmin, lalu import file `database.sql`.
3. Sesuaikan pengaturan database di `api/config.php` jika diperlukan.
4. Buka [http://localhost/TitikTemu](http://localhost/TitikTemu) di browser.
