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

## 💡 Panduan Alur Penggunaan Pertama

1. **Registrasi Akun Baru**: Buka halaman registrasi untuk membuat akun UMKM baru.
2. **Lengkapi Profil Bisnis**: Di dashboard utama, lengkapi nama usaha, kategori industri, dan kapasitas produksi bulanan Anda.
3. **Tambahkan Bahan Baku (Bahan Dasar)**: Buka tab **Bahan Baku**, lalu masukkan daftar bahan (misal: Tepung Terigu, Gula, Kemasan Kardus) lengkap dengan harga belinya.
4. **Input Biaya Overhead**: Masukkan biaya bulanan Anda seperti Sewa Ruko dan Listrik di tab **Biaya Overhead**.
5. **Buat Produk Pertama**: Klik tombol **+ Tambah Produk Baru** di tab **Produk & HPP** untuk meluncurkan asisten pintar (wizard) yang akan menghitung HPP secara real-time dan merekomendasikan harga jual berdasarkan margin target Anda!

---
Dibuat dengan ❤️ oleh Antigravity untuk Kemakmuran UMKM Indonesia yang Go-Modern dan Hemat Biaya.
