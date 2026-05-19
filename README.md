# HPP UMKM SaaS Platform 🏭🛒🤝

Aplikasi SaaS Premium berbasis web untuk menghitung **Harga Pokok Penjualan (HPP)** dan **Profitabilitas** secara presisi, dirancang khusus untuk pemilik UMKM (Usaha Mikro, Kecil, dan Menengah) di Indonesia yang sensitif terhadap kerumitan akuntansi.

Aplikasi ini mendeteksi jenis alur kalkulasi secara otomatis melalui **Wizard Langkah-demi-Langkah** yang ramah pengguna, membagi alur kalkulasi ke dalam 3 tipe usaha:
1. **Produksi Sendiri (Manufaktur)**: Mengkalkulasi HPP berdasarkan Resep Bahan Baku, Upah Tenaga Kerja Langsung, dan Alokasi Biaya Overhead Tetap.
2. **Beli & Jual Kembali (Dagang)**: Mengkalkulasi HPP berdasarkan Harga Beli Supplier ditambah Ongkos Kirim dan Biaya Penanganan.
3. **Jasa / Layanan (Jasa)**: Mengkalkulasi HPP berdasarkan Waktu Pengerjaan, Upah Tenaga Ahli, dan Alokasi Biaya Overhead Pendukung.

---

## 🌟 Fitur Utama

- **Dashboard Analitik Profitabilitas**: Visualisasi total produk, rata-rata margin keuntungan, overhead bulanan, serta highlight produk dengan profitabilitas tertinggi dan terendah.
- **Wizard Deteksi Tipe Otomatis**: Pertanyaan sederhana bergaya form WhatsApp untuk mengklasifikasikan tipe usaha pengguna secara otomatis tanpa istilah akuntansi yang rumit.
- **Database Bahan Baku Terpusat**: Input stok harga beli bahan baku satu kali, dan gunakan berkali-kali untuk menyusun formula resep produk manufaktur secara presisi.
- **Kalkulator Overhead Bulanan Dinamis**: Pengguna menginput biaya overhead (listrik, internet, sewa ruko), dan sistem secara otomatis membaginya berdasarkan kapasitas bulanan untuk dialokasikan ke HPP produk.
- **Multi-Tenant Data Isolation**: Keamanan data terjamin. Setiap pengguna UMKM hanya dapat melihat, mengedit, dan mengelola data bisnis mereka sendiri.

---

## 🛠️ Tech Stack

- **Backend**: Laravel 11.x (PHP 8.2+)
- **Frontend**: React.js, TypeScript, Inertia.js
- **Styling**: Tailwind CSS & Modern Glassmorphism
- **Database**: MySQL

---

## 🚀 Langkah Instalasi Lokal (Windows/Mac/Linux)

Ikuti panduan langkah-demi-langkah ini untuk menjalankan aplikasi HPP UMKM di komputer lokal Anda:

### 1. Kloning Repositori & Masuk ke Direktori
```bash
cd d:\web\hris\hpp-umkm
```

### 2. Install Dependensi Backend
```bash
composer install
```

### 3. Konfigurasi Environment File
Salin file `.env.example` menjadi `.env`:
```bash
cp .env.example .env
```
Buka file `.env` dan pastikan konfigurasi koneksi database MySQL sudah benar:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=hpp_umkm
DB_USERNAME=root
DB_PASSWORD=
```

### 4. Generate Application Key
```bash
php artisan key:generate
```

### 5. Jalankan Database Migrations & Seeders
Migrasikan semua tabel (termasuk struktur HPP, bahan baku, produk, overhead, dan user):
```bash
php artisan migrate --force
```

### 6. Install Dependensi Frontend (React + TypeScript)
Untuk menghindari konflik versi Vite & React, gunakan flag `--legacy-peer-deps`:
```bash
npm install --legacy-peer-deps
```

### 7. Jalankan Server Pengembangan (Jalankan di 2 Terminal Terpisah)

- **Terminal 1: Vite Compiler**
  ```bash
  npm run dev
  ```

- **Terminal 2: Laravel Server**
  ```bash
  php artisan serve
  ```

Buka browser Anda dan akses aplikasi di **[http://127.0.0.1:8000](http://127.0.0.1:8000)**.

---

## 🌐 Langkah Instalasi di Hosting

Aplikasi HPP UMKM menggunakan stack modern **Laravel + React (Inertia.js)**. Berikut adalah panduan instalasi untuk dua skenario hosting yang paling umum digunakan:

---

### Skenario A: Shared Hosting (cPanel)

Langkah paling aman untuk Shared Hosting tanpa akses SSH root:

#### 1. Persiapan Aset di Komputer Lokal (Sebelum Upload)
Agar server hosting tidak perlu menjalankan proses kompilasi Node.js, compile semua aset JavaScript/CSS di komputer lokal Anda terlebih dahulu:
```bash
# Compile aset frontend (React + Tailwind) ke public/build
npm run build

# Install composer dependencies khusus untuk server produksi
composer install --no-dev --optimize-autoloader
```

#### 2. Unggah File ke cPanel
1. Buat folder proyek baru di direktori home akun cPanel Anda (di luar `public_html`), misalnya `/home/username/hpp-umkm`.
2. Kompres/Zip semua file di folder lokal Anda (kecuali folder `node_modules`, `.git`, dan file `.env`).
3. Unggah file ZIP tersebut ke folder `/home/username/hpp-umkm` di cPanel menggunakan **File Manager**, lalu ekstrak.

#### 3. Konfigurasi Document Root (Penting!)
Di Laravel, titik masuk utama aplikasi berada di folder `public`.
- **Rekomendasi Utama (Modern cPanel):** Buka menu **Domains** di cPanel, cari domain Anda, lalu ubah **Document Root**-nya agar mengarah langsung ke `/home/username/hpp-umkm/public`.
- **Solusi Alternatif (Jika Document Root tidak bisa diubah):**
  1. Pindahkan isi dari folder `/home/username/hpp-umkm/public` ke folder `public_html` domain utama Anda.
  2. Buka file `public_html/index.php` dan sesuaikan path bootstrap di baris berikut:
     ```php
     // Ubah baris pemanggilan bootstrap dari default ke folder proyek Anda
     require __DIR__.'/../hpp-umkm/bootstrap/app.php';
     ```

#### 4. Konfigurasi Database & Environment
1. Buat database baru, user database baru, dan berikan semua hak akses (*privileges*) melalui menu **MySQL Database Wizard** di cPanel.
2. Di File Manager cPanel, buat file baru bernama `.env` di dalam folder `/home/username/hpp-umkm/` lalu isi parameter koneksi database Anda:
   ```env
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://domainanda.com

   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=nama_database_anda
   DB_USERNAME=user_database_anda
   DB_PASSWORD=password_database_anda
   ```
3. Generate application key dengan menjalankan file cron job sekali atau akses terminal cPanel (jika tersedia):
   ```bash
   php artisan key:generate
   ```

#### 5. Menjalankan Database Migrations di Shared Hosting
- **Opsi 1 (Jika cPanel memiliki akses Terminal):**
  Jalankan perintah berikut di folder proyek `/home/username/hpp-umkm`:
  ```bash
  php php artisan migrate --force
  ```
- **Opsi 2 (Melalui Cron Job cPanel jika Terminal tidak aktif):**
  Tambahkan cron job baru di cPanel dengan perintah sekali jalan:
  ```bash
  cd /home/username/hpp-umkm && php artisan migrate --force
  ```
  Hapus cron job ini setelah migrasi sukses dilakukan.

---

### Skenario B: Virtual Private Server (VPS - Ubuntu + Nginx + MySQL)

Metode deployment profesional di VPS menggunakan Git:

#### 1. Persiapan Awal
Pastikan VPS Anda telah terinstall **PHP 8.2+**, **Composer**, **Node.js/NPM**, **MySQL**, dan **Nginx**.

#### 2. Kloning Repositori
```bash
# Clone proyek langsung ke direktori www
git clone https://github.com/yusufburhani20/umkm.git /var/www/hpp-umkm
cd /var/www/hpp-umkm
```

#### 3. Atur Kepemilikan & Hak Akses Folder
Nginx membutuhkan akses penuh ke folder `storage` dan `bootstrap/cache`:
```bash
sudo chown -R www-data:www-data /var/www/hpp-umkm/storage /var/www/hpp-umkm/bootstrap/cache
sudo chmod -R 775 /var/www/hpp-umkm/storage /var/www/hpp-umkm/bootstrap/cache
```

#### 4. Jalankan Instalasi & Build
```bash
# Buat file env
cp .env.example .env

# Install Composer & NPM dependencies
composer install --no-dev --optimize-autoloader
npm install --legacy-peer-deps
npm run build

# Generate Key & Jalankan Migrasi
php artisan key:generate
php artisan migrate --force
```

#### 5. Optimasi Kinerja Server (Wajib di Production)
```bash
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

#### 6. Konfigurasi Nginx Server Block
Buat file konfigurasi Nginx baru di `/etc/nginx/sites-available/hpp-umkm`:
```nginx
server {
    listen 80;
    server_name domainanda.com;
    root /var/www/hpp-umkm/public;

    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";

    index index.php;

    charset utf-8;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location = /favicon.ico { access_log off; log_not_found off; }
    location = /robots.txt  { access_log off; log_not_found off; }

    error_page 404 /index.php;

    location ~ \.php$ {
        fastcgi_pass unix:/var/run/php/php8.2-fpm.sock;
        fastcgi_param SCRIPT_FILENAME $realpath_root$fastcgi_script_name;
        include fastcgi_params;
    }

    location ~ /\.(?!well-known).* {
        deny all;
    }
}
```
Aktifkan konfigurasi dan restart Nginx:
```bash
sudo ln -s /etc/nginx/sites-available/hpp-umkm /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 💡 Panduan Alur Penggunaan Pertama

1. **Registrasi Akun Baru**: Buka halaman registrasi untuk membuat akun UMKM baru.
2. **Lengkapi Profil Bisnis**: Di dashboard utama, lengkapi nama usaha, kategori industri, dan kapasitas produksi bulanan Anda.
3. **Tambahkan Bahan Baku (Bahan Dasar)**: Buka tab **Bahan Baku**, lalu masukkan daftar bahan (misal: Tepung Terigu, Gula, Kemasan Kardus) lengkap dengan harga belinya.
4. **Input Biaya Overhead**: Masukkan biaya bulanan Anda seperti Sewa Ruko dan Listrik di tab **Biaya Overhead**.
5. **Buat Produk Pertama**: Klik tombol **+ Tambah Produk Baru** di tab **Produk & HPP** untuk meluncurkan asisten pintar (wizard) yang akan menghitung HPP secara real-time dan merekomendasikan harga jual berdasarkan margin target Anda!

---
Dibuat dengan ❤️ oleh Antigravity untuk Kemakmuran UMKM Indonesia yang Go-Modern dan Hemat Biaya.
