-- Skema database TitikTemu. Dapat diimpor melalui phpMyAdmin atau mysql.
CREATE DATABASE IF NOT EXISTS titiktemu CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE titiktemu;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id), UNIQUE KEY uq_users_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS kategori (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama VARCHAR(60) NOT NULL,
  PRIMARY KEY (id), UNIQUE KEY uq_kategori_nama (nama)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS laporan (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  jenis ENUM('Hilang','Ditemukan') NOT NULL,
  nama VARCHAR(120) NOT NULL,
  kategori_id INT UNSIGNED NOT NULL,
  tanggal DATE NOT NULL,
  lokasi VARCHAR(60) NOT NULL,
  deskripsi TEXT NOT NULL,
  ciri VARCHAR(255) NOT NULL DEFAULT '',
  foto VARCHAR(255) NOT NULL DEFAULT '',
  status ENUM('Aktif','Cocok','Dikembalikan','Ditutup') NOT NULL DEFAULT 'Aktif',
  auto_cocok TINYINT(1) NOT NULL DEFAULT 0,
  pelapor_id INT UNSIGNED NULL,
  nama_pelapor VARCHAR(100) NOT NULL,
  kontak_nim VARCHAR(15) NOT NULL,
  kontak_telp VARCHAR(20) NOT NULL,
  kontak_email VARCHAR(120) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id), KEY ix_laporan_tanggal (tanggal), KEY ix_laporan_status (status),
  KEY ix_laporan_kategori (kategori_id), KEY ix_laporan_pelapor (pelapor_id),
  CONSTRAINT fk_laporan_kategori FOREIGN KEY (kategori_id) REFERENCES kategori(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  CONSTRAINT fk_laporan_pelapor FOREIGN KEY (pelapor_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS klaim (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  laporan_id INT UNSIGNED NOT NULL,
  pengklaim_id INT UNSIGNED NOT NULL,
  nim VARCHAR(15) NOT NULL,
  telp VARCHAR(20) NOT NULL,
  bukti TEXT NOT NULL,
  status ENUM('Menunggu','Disetujui','Ditolak') NOT NULL DEFAULT 'Menunggu',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id), KEY ix_klaim_laporan_status (laporan_id,status),
  KEY ix_klaim_pengklaim (pengklaim_id),
  CONSTRAINT fk_klaim_laporan FOREIGN KEY (laporan_id) REFERENCES laporan(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_klaim_pengklaim FOREIGN KEY (pengklaim_id) REFERENCES users(id)
    ON UPDATE CASCADE ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Akun demo: mahasiswa memakai 123456, admin memakai admin123.
-- Hash di bawah dihasilkan dengan password_hash() PHP dan diterima password_verify().
INSERT IGNORE INTO users (nama,email,password_hash,role) VALUES
 ('Nafisa Husna','nafisa@polibatam.ac.id','$2y$10$nOeeqTGt1d3onpXC9HIx8O3rdDPgGNMQ67h0WD8M/uNXmRFunEaDK','user'),
 ('Safira','safira@polibatam.ac.id','$2y$10$nOeeqTGt1d3onpXC9HIx8O3rdDPgGNMQ67h0WD8M/uNXmRFunEaDK','user'),
 ('Rizky Pratama','rizky@polibatam.ac.id','$2y$10$nOeeqTGt1d3onpXC9HIx8O3rdDPgGNMQ67h0WD8M/uNXmRFunEaDK','user'),
 ('Dewi Lestari','dewi@polibatam.ac.id','$2y$10$nOeeqTGt1d3onpXC9HIx8O3rdDPgGNMQ67h0WD8M/uNXmRFunEaDK','user'),
 ('Nafisa Husna','admin.nafisa@polibatam.ac.id','$2y$10$i6P9oGV8quW3.xhJU4VHJ.sjqXXAMQSAONzvdSJ80OTs3KGrP1ieG','admin'),
 ('Safira','admin.safira@polibatam.ac.id','$2y$10$i6P9oGV8quW3.xhJU4VHJ.sjqXXAMQSAONzvdSJ80OTs3KGrP1ieG','admin');

-- Contoh kategori dan laporan untuk instalasi baru.
INSERT IGNORE INTO kategori (id,nama) VALUES
 (1,'Tas'),(2,'Kartu & Identitas'),(3,'Barang Pribadi'),(4,'Elektronik'),
 (5,'Buku'),(6,'Kunci'),(7,'Dompet'),(8,'Aksesori');

INSERT IGNORE INTO laporan
 (id,jenis,nama,kategori_id,tanggal,lokasi,deskripsi,ciri,foto,status,auto_cocok,pelapor_id,nama_pelapor,kontak_nim,kontak_telp,kontak_email)
VALUES
 (1048,'Hilang','Ransel Hitam',1,'2026-10-18','Perpustakaan Pusat','Ransel hitam tertinggal di Perpustakaan Pusat. Hubungi pelapor dengan menyebutkan ciri khusus untuk verifikasi.','Ada gantungan kecil di resleting depan','assets/images/tas.jpg','Aktif',0,NULL,'Nafisa Husna','23104567','0812 3456 7890','nafisa@polibatam.ac.id'),
 (1047,'Ditemukan','Kartu Tanda Mahasiswa',2,'2026-10-17','Gedung Sains','Kartu mahasiswa ditemukan di Gedung Sains. Pemilik diminta menjelaskan ciri kartu saat mengajukan klaim.','Selubung kartu bening','assets/images/kartu.jpg','Aktif',0,NULL,'Safira','23104568','0813 4567 8901','safira@polibatam.ac.id'),
 (1046,'Ditemukan','Botol Minum Biru',3,'2026-10-16','Pusat Olahraga','Botol minum biru ditemukan di Pusat Olahraga.','Ada stiker bintang','assets/images/botol_biru.jpg','Aktif',0,NULL,'Rizky Pratama','23104569','0812 5555 9876','rizky@polibatam.ac.id'),
 (1045,'Hilang','Penyuara Telinga Nirkabel',4,'2026-10-15','Pusat Mahasiswa','Earbuds nirkabel hilang di area Pusat Mahasiswa.','Casing putih dengan goresan kecil','assets/images/airpods.jpg','Aktif',0,NULL,'Dewi Lestari','23104570','0813 7777 1234','dewi@polibatam.ac.id'),
 (1044,'Hilang','Buku Kalkulus',5,'2026-10-14','Ruang Kuliah A','Buku kalkulus tertinggal di Ruang Kuliah A.','Sampul memiliki nama pada halaman dalam','assets/images/buku.jpg','Dikembalikan',0,NULL,'Nafisa Husna','23104567','0812 3456 7890','nafisa@polibatam.ac.id'),
 (1043,'Ditemukan','Payung Abu-abu',3,'2026-10-13','Kantin Utama','Payung abu-abu ditemukan di Kantin Utama.','Gagang melengkung hitam','assets/images/payung.jpg','Aktif',0,NULL,'Safira','23104568','0813 4567 8901','safira@polibatam.ac.id'),
 (1042,'Ditemukan','Kunci Motor + Gantungan',6,'2026-09-22','Pusat Olahraga','Satu set kunci motor ditemukan di Pusat Olahraga.','Gantungan berbentuk bulat','assets/images/kunci.jpg','Dikembalikan',0,NULL,'Rizky Pratama','23104569','0812 5555 9876','rizky@polibatam.ac.id'),
 (1041,'Hilang','Dompet Cokelat',7,'2026-09-15','Kantin Utama','Dompet cokelat hilang di sekitar Kantin Utama.','Berisi kartu keanggotaan dengan inisial pemilik','assets/images/dompet_coklat.jpg','Aktif',0,NULL,'Dewi Lestari','23104570','0813 7777 1234','dewi@polibatam.ac.id'),
 (1040,'Hilang','Jam Tangan Hitam',8,'2026-09-08','Gedung Sains','Jam tangan hitam hilang di Gedung Sains.','Tali jam hitam','assets/images/jam.jpg','Ditutup',0,NULL,'Nafisa Husna','23104567','0812 3456 7890','nafisa@polibatam.ac.id'),
 (1039,'Ditemukan','Laptop Abu-abu',4,'2026-08-20','Perpustakaan Pusat','Laptop abu-abu ditemukan di Perpustakaan Pusat.','Ada stiker kecil pada bagian bawah','assets/images/laptop.jpg','Dikembalikan',0,NULL,'Safira','23104568','0813 4567 8901','safira@polibatam.ac.id');
