# 📋 RENCANA PRODUK: SaaS Perhitungan HPP UMKM
### Dokumen Perencanaan Lengkap — Versi 1.0
**Tanggal:** 19 Mei 2026  
**Dibuat oleh:** Tim Pengembang

---

## BAB 1: APA ITU APLIKASI INI?

### 1.1 Definisi Sederhana

**HPP UMKM** adalah aplikasi berbasis web (Software as a Service / SaaS) yang membantu pemilik usaha kecil dan menengah untuk menjawab satu pertanyaan paling krusial dalam bisnis:

> *"Berapa seharusnya saya menjual produk ini agar tidak rugi dan tetap untung?"*

Masalah yang sering terjadi di lapangan: banyak pemilik UMKM menentukan harga jual **secara perkiraan atau perasaan**, tanpa tahu berapa sesungguhnya biaya yang dikeluarkan untuk membuat atau mendapatkan produk tersebut. Akibatnya:

- Harga terlalu murah → usaha berjalan tapi tidak untung, bahkan merugi diam-diam
- Harga terlalu mahal → pelanggan kabur ke kompetitor
- Tidak tahu mana produk yang paling menguntungkan dan mana yang harus dihentikan

Aplikasi ini menyelesaikan semua masalah di atas dengan cara yang **sangat mudah dipahami**, bahkan oleh pemilik warung atau home industry sekalipun.

---

### 1.2 Istilah Penting yang Perlu Difahami

| Istilah | Artinya |
|---|---|
| **HPP** | Harga Pokok Penjualan — total biaya yang dikeluarkan untuk membuat/mendapatkan 1 unit produk |
| **Margin** | Selisih keuntungan antara harga jual dan HPP, dinyatakan dalam persen |
| **Overhead** | Biaya tetap bulanan yang tidak langsung terkait produksi, seperti sewa ruko, listrik, internet |
| **SaaS** | Software as a Service — pengguna membayar langganan bulanan/tahunan untuk menggunakan aplikasi via browser, tanpa perlu install |
| **Multi-Tenant** | Satu aplikasi digunakan oleh banyak pengguna berbeda, dan data tiap pengguna sepenuhnya terpisah dan aman |

---

## BAB 2: SIAPA PENGGUNANYA?

### 2.1 Target Pengguna Utama

Aplikasi ini dirancang untuk **pemilik UMKM** dengan karakteristik:

- Memiliki usaha skala kecil hingga menengah di Indonesia
- **Tidak berlatar belakang akuntansi** — tidak familiar dengan istilah BEP, COGS, dll
- Menggunakan smartphone atau laptop sehari-hari
- Membutuhkan solusi cepat, praktis, dan terjangkau

### 2.2 Tiga Jenis Usaha yang Dilayani

Aplikasi ini secara otomatis mendeteksi jenis usaha dan memberikan alur perhitungan yang berbeda untuk masing-masing:

#### 🏭 Tipe 1: MANUFAKTUR (Produksi Sendiri)
**Contoh:** Produsen kue rumahan, kerajinan tangan, konveksi pakaian, sablon, produk kosmetik rumahan, minuman kemasan, makanan frozen food.

Cara hitung HPP-nya:
```
HPP = Biaya Bahan Baku + Biaya Tenaga Kerja + Alokasi Overhead
```
*Contoh nyata: Ibu Sari produksi 100 bungkus kue nastar/bulan. Bahan baku Rp 8.000/bungkus, upah kerja Rp 1.500/bungkus, sewa dapur + listrik dialokasikan Rp 500/bungkus. Maka HPP = Rp 10.000/bungkus.*

#### 🛒 Tipe 2: DAGANG (Beli & Jual Kembali)  
**Contoh:** Reseller produk impor, toko sembako, dropshipper, pedagang pasar, toko online yang beli dari supplier lalu jual kembali.

Cara hitung HPP-nya:
```
HPP = Harga Beli dari Supplier + Ongkos Kirim + Biaya Penanganan
```
*Contoh nyata: Pak Budi beli sepatu dari supplier seharga Rp 85.000, ongkir Rp 10.000, biaya packing Rp 2.000. Maka HPP = Rp 97.000/pasang.*

#### 🤝 Tipe 3: JASA (Layanan)
**Contoh:** Salon kecantikan, bengkel motor, jasa desain grafis, laundry kiloan, jasa las, jasa servis elektronik.

Cara hitung HPP-nya:
```
HPP = Biaya Tenaga Kerja (Jam Kerja × Tarif/Jam) + Alokasi Overhead
```
*Contoh nyata: Mbak Dewi punya salon, 1 sesi blow dry butuh 1 jam, gaji karyawan Rp 15.000/jam, listrik + sewa kios dialokasikan Rp 3.000/sesi. Maka HPP = Rp 18.000/sesi.*

---

## BAB 3: ALUR PENGGUNAAN LENGKAP (USER JOURNEY)

Berikut adalah perjalanan lengkap seorang pengguna dari pertama kali menemukan aplikasi hingga menggunakannya sehari-hari:

---

### TAHAP 1: MENEMUKAN & MENDAFTAR

```
[Pengguna menemukan aplikasi] 
        ↓
[Membuka halaman Landing Page di browser]
        ↓
[Melihat penjelasan singkat manfaat & cara kerja aplikasi]
        ↓
[Klik tombol "Daftar Gratis"]
        ↓
[Mengisi: Nama, Email, Kata Sandi]
        ↓
[Akun berhasil dibuat → Masuk ke Dashboard]
```

**Apa yang dilihat pengguna di Landing Page?**
- Penjelasan masalah yang diselesaikan ("Apakah kamu tahu berapa untung setiap produkmu?")
- Demo visual simulasi kalkulasi HPP
- Daftar fitur utama
- Testimoni dari pengguna
- Tombol daftar gratis dan pilihan paket berlangganan

---

### TAHAP 2: ONBOARDING (Pertama Kali Masuk)

Saat pertama kali login, pengguna **belum bisa langsung menghitung HPP** — mereka perlu mengisi profil dasar usaha mereka. Aplikasi akan menampilkan **widget selamat datang** yang memandu mereka:

```
[Masuk ke Dashboard]
        ↓
[Muncul Banner Onboarding Berwarna Indigo]
        ↓
[Pengguna mengisi form singkat:]
  - Nama Usaha/Toko          → contoh: "Dapur Nastar Bu Sari"
  - Kategori Industri         → pilihan: Makanan & Minuman / Pakaian / Kerajinan / Jasa / Ritel
  - Kapasitas Produksi Bulanan→ contoh: 500 (unit per bulan)
  - No. HP/WA (opsional)
  - Alamat Usaha (opsional)
        ↓
[Klik "Simpan & Mulai Dasbor"]
        ↓
[Dashboard aktif penuh dengan data kosong, siap diisi]
```

---

### TAHAP 3: SETUP AWAL DATA MASTER

Sebelum bisa menghitung HPP produk, pengguna perlu mengisi dua data master terlebih dahulu:

#### 3a. Input Bahan Baku (untuk Manufaktur)

```
[Navigasi ke menu "Bahan Baku"]
        ↓
[Klik "+ Tambah Bahan Baku"]
        ↓
[Mengisi:]
  - Nama Bahan    → "Tepung Terigu"
  - Satuan        → "kg" / "gram" / "liter" / "ml" / "pcs" / "lembar"
  - Harga per Unit→ Rp 14.000 per kg
        ↓
[Simpan → Bahan baku masuk ke database]
        ↓
[Ulangi untuk semua bahan baku yang digunakan]
```

**Kenapa perlu diinput dulu?** Karena nanti saat membuat produk, pengguna tinggal memilih bahan dari daftar ini dan memasukkan berapa banyak yang dipakai. Jika harga bahan baku naik, cukup ubah di sini satu kali — semua produk yang menggunakan bahan ini akan otomatis ikut terhitung ulang HPP-nya.

#### 3b. Input Biaya Overhead (untuk semua tipe)

```
[Navigasi ke menu "Biaya Overhead"]
        ↓
[Klik "+ Tambah Biaya"]
        ↓
[Mengisi:]
  - Nama Biaya    → "Sewa Ruko"
  - Jumlah/Bulan  → Rp 2.000.000
        ↓
[Simpan]
        ↓
[Ulangi untuk: Listrik, Air, Internet, Gaji Admin, Kemasan Umum, dll]
```

**Bagaimana overhead ini masuk ke HPP?**
Sistem menjumlahkan semua overhead, lalu membaginya dengan kapasitas produksi bulanan yang sudah diisi saat onboarding.

*Contoh: Total overhead Rp 3.000.000/bulan ÷ kapasitas 500 unit = Rp 6.000/unit*

Angka Rp 6.000 ini otomatis ditambahkan ke HPP setiap produk manufaktur/jasa.

---

### TAHAP 4: MEMBUAT PRODUK & MENGHITUNG HPP

Ini adalah inti dari aplikasi. Pengguna menambahkan produk melalui **wizard langkah demi langkah**:

#### Langkah 1: Identifikasi Tipe Produk

```
[Navigasi ke "Produk & HPP"]
        ↓
[Klik "+ Tambah Produk Baru"]
        ↓
[Sistem bertanya dengan bahasa awam:]

  "Bagaimana cara Anda mendapatkan produk ini?"
  
  🏭 [Saya membuat/memproduksi sendiri]  ← klik → alur Manufaktur
  🛒 [Saya beli dari supplier lalu jual]  ← klik → alur Dagang
  🤝 [Saya menjual jasa/layanan]          ← klik → alur Jasa
```

#### Langkah 2a: Jika Manufaktur — Buat Resep

```
[Muncul form resep/formula produk]
  
  Nama Produk: "Nastar Keju Premium"
  Satuan Jual: "toples"
  
  [Pilih Bahan Baku dari Daftar:]
  + Tepung Terigu    → 250 gram
  + Mentega          → 150 gram  
  + Kuning Telur     → 3 butir
  + Keju Parut       → 100 gram
  + Selai Nanas      → 100 gram
  + Kemasan Toples   → 1 pcs
  
  [Jam Tenaga Kerja]
  Jam kerja per toples: 1.5 jam
  Tarif upah per jam : Rp 10.000
  
  [Target Margin Keuntungan]
  Ingin untung berapa persen? → 40%
```

#### Langkah 2b: Jika Dagang — Isi Harga Beli

```
  Nama Produk: "Sepatu Sneakers Putih Size 40"
  Satuan Jual: "pasang"
  
  Harga Beli dari Supplier: Rp 85.000
  Ongkos Kirim per Unit   : Rp 10.000
  Biaya Lain-lain         : Rp 2.000
  
  Target Margin: 35%
```

#### Langkah 2c: Jika Jasa — Isi Waktu & Tarif

```
  Nama Layanan: "Blow Dry + Styling"
  Satuan      : "sesi"
  
  Jam kerja per sesi    : 1 jam
  Tarif karyawan per jam: Rp 15.000
  
  Target Margin: 50%
```

#### Langkah 3: Lihat Hasil Kalkulasi (Real-time!)

Sambil pengguna mengetik, panel sebelah kanan **langsung menampilkan kalkulasi** tanpa perlu klik apapun:

```
┌─────────────────────────────────────┐
│  RINGKASAN HPP & REKOMENDASI        │
│─────────────────────────────────────│
│  Biaya Bahan Baku      : Rp 28.500  │
│  Biaya Tenaga Kerja    : Rp 15.000  │
│  Alokasi Overhead      : Rp  6.000  │
│─────────────────────────────────────│
│  ✅ HPP per Unit       : Rp 49.500  │
│─────────────────────────────────────│
│  Target Margin         : 40%        │
│  💰 Rekomendasi Jual   : Rp 69.300  │
│─────────────────────────────────────│
│  [Simpan & Hitung HPP]              │
└─────────────────────────────────────┘
```

---

### TAHAP 5: MENGGUNAKAN DASHBOARD ANALITIK

Setelah beberapa produk ditambahkan, Dashboard akan menampilkan gambaran keseluruhan bisnis secara visual:

```
┌────────────────────────────────────────────────────────┐
│  DASBOR ANALITIK — Dapur Nastar Bu Sari                │
├──────────┬───────────┬───────────────┬─────────────────┤
│ 5 Produk │ Rp 3 Juta │  Avg Margin   │  Nastar Keju   │
│ Terdaftar│ Overhead  │    38,5%      │  Produk Terbaik │
└──────────┴───────────┴───────────────┴─────────────────┘

  Daftar Semua Produk:
  ┌──────────────────────┬──────────┬──────────┬─────────┐
  │ Produk               │ HPP      │ Jual     │ Margin  │
  ├──────────────────────┼──────────┼──────────┼─────────┤
  │ Nastar Keju Premium  │ Rp49.500 │ Rp69.000 │ 🟢 39% │
  │ Kastengel Keju       │ Rp44.000 │ Rp62.000 │ 🟢 41% │
  │ Putri Salju          │ Rp38.000 │ Rp50.000 │ 🟡 32% │
  │ Kue Lidah Kucing     │ Rp52.000 │ Rp65.000 │ 🔴 25% │
  └──────────────────────┴──────────┴──────────┴─────────┘
  
  ⚠️  "Kue Lidah Kucing" memiliki margin di bawah 30% — 
       pertimbangkan menaikkan harga atau menekan biaya bahan.
```

---

### TAHAP 6: SKENARIO SEHARI-HARI (Update & Simulasi)

**Skenario A: Harga Bahan Baku Naik**
```
[Tepung Terigu naik dari Rp 14.000 → Rp 17.000/kg]
        ↓
[Pengguna update harga di menu "Bahan Baku"]
        ↓
[OTOMATIS: Semua produk yang pakai Tepung Terigu dihitung ulang HPP-nya]
        ↓
[Dashboard menampilkan: "3 produk mengalami kenaikan HPP, periksa margin Anda!"]
```

**Skenario B: Ingin Cek Jika Ganti Supplier**
```
[Coba ubah harga beli produk dagang sementara]
        ↓
[Lihat perubahan HPP dan harga jual di panel preview]
        ↓
[Jika cocok → simpan / Jika tidak → batalkan]
```

---

## BAB 4: FITUR LENGKAP YANG AKAN ADA

### 4.1 Fitur yang Sudah Dibangun ✅

| No | Fitur | Keterangan |
|---|---|---|
| 1 | Registrasi & Login | Multi-tenant, setiap pengguna data terisolasi |
| 2 | Profil Usaha (Onboarding) | Nama toko, kategori, kapasitas produksi |
| 3 | Database Bahan Baku | CRUD lengkap, harga per satuan |
| 4 | Biaya Overhead Bulanan | CRUD, auto-alokasi ke produk |
| 5 | Produk & Kalkulator HPP | Wizard 3 tipe, kalkulasi real-time |
| 6 | Dashboard Analitik | Ringkasan margin, produk terbaik/terburuk |
| 7 | Edit Produk + Preview HPP | Update resep dengan live kalkulator |
| 8 | Landing Page | Halaman perkenalan produk |
| 9 | Halaman Autentikasi Premium | Login, Register, Lupa Sandi |

### 4.2 Fitur yang Akan Dikembangkan Selanjutnya 🔜

| No | Fitur | Prioritas | Keterangan |
|---|---|---|---|
| 1 | **Laporan PDF** | ⭐⭐⭐ Tinggi | Export laporan HPP per produk atau per periode ke PDF |
| 2 | **Grafik Tren Margin** | ⭐⭐⭐ Tinggi | Visualisasi grafis perkembangan margin dari bulan ke bulan |
| 3 | **Simulasi Kenaikan Biaya** | ⭐⭐ Sedang | "Jika bahan naik 20%, HPP jadi berapa?" tanpa harus simpan |
| 4 | **Alert Margin Bahaya** | ⭐⭐ Sedang | Notifikasi otomatis jika margin produk jatuh di bawah ambang |
| 5 | **Multi-Produk Kategori** | ⭐⭐ Sedang | Kelompokkan produk per lini (misal: kue kering, kue basah) |
| 6 | **Catatan Penjualan Harian** | ⭐⭐ Sedang | Input berapa unit terjual per hari → hitung omzet & laba bersih |
| 7 | **Fitur Berbagi / Print** | ⭐ Rendah | Bagikan ringkasan HPP produk sebagai gambar/link ke WA |
| 8 | **Modul Langganan (Billing)** | ⭐⭐⭐ Tinggi | Paket Free/Pro/Business dengan batas fitur berbeda |
| 9 | **Aplikasi Mobile (PWA)** | ⭐ Rendah | Akses via HP dengan tampilan seperti aplikasi |
| 10 | **Ekspor Excel** | ⭐⭐ Sedang | Download semua data produk + HPP ke spreadsheet |

---

## BAB 5: MODEL BISNIS (Bagaimana Aplikasi Ini Menghasilkan Uang)

### 5.1 Sistem Berlangganan (Subscription)

Rencana paket harga yang akan ditawarkan:

| Paket | Harga | Batas | Fitur |
|---|---|---|---|
| **Gratis** | Rp 0/bulan | 3 produk, 5 bahan baku | Kalkulator dasar, tanpa ekspor |
| **Starter** | Rp 29.000/bulan | 20 produk, tanpa batas bahan | + Laporan PDF, + Email support |
| **Pro** | Rp 59.000/bulan | Tanpa batas produk | + Grafik analitik, + Simulasi kenaikan harga, + Multi-kategori |
| **Business** | Rp 149.000/bulan | Multi-pengguna dalam 1 toko | + Semua fitur Pro + Akses tim (kasir, manajer) + Prioritas support |

### 5.2 Model Akuisisi Pengguna

```
[Iklan di Facebook/Instagram/TikTok] 
        ↓
[Pengguna daftar GRATIS] 
        ↓
[Pakai fitur gratis, terasa manfaatnya] 
        ↓
[Kena batas 3 produk → upgrade ke Starter] 
        ↓
[Butuh laporan PDF → upgrade ke Pro]
```

Strategi ini disebut **"Freemium"** — paling efektif untuk menjangkau UMKM yang sensitif harga.

---

## BAB 6: ALUR TEKNIS CARA KERJA SISTEM

### 6.1 Arsitektur Aplikasi

```
[Browser Pengguna]
       ↕  HTTPS
[Server Web — Laravel (PHP)]
  ├── Routing & Controller
  ├── Business Logic (Kalkulasi HPP)
  └── Database (MySQL)
       ↕  Inertia.js (bridge)
[Antarmuka — React (TypeScript)]
  ├── Dashboard
  ├── Form Input
  └── Visualisasi Data
```

### 6.2 Rumus Perhitungan HPP yang Digunakan

**Untuk Manufaktur:**
```
HPP = Σ(Harga Bahan × Jumlah Pakai) + (Jam Kerja × Tarif/Jam) + (Total Overhead Bulanan ÷ Kapasitas/Bulan)
```

**Untuk Dagang:**
```
HPP = Harga Beli Supplier + Ongkos Kirim + Biaya Lain-lain
```

**Untuk Jasa:**
```
HPP = (Jam Kerja × Tarif/Jam) + (Total Overhead Bulanan ÷ Kapasitas/Bulan)
```

**Rekomendasi Harga Jual:**
```
Harga Jual = HPP × (1 + Target Margin / 100)
Contoh: HPP Rp 49.500 dengan target margin 40% → Rp 49.500 × 1,4 = Rp 69.300
```

---

## BAB 7: TAMPILAN ANTAR MUKA (UI Overview)

### 7.1 Hierarki Menu Navigasi

```
📊 Dashboard             ← Ringkasan seluruh bisnis
🧪 Bahan Baku            ← Input & kelola stok harga bahan
💸 Biaya Overhead        ← Input biaya tetap bulanan
📦 Produk & HPP          ← Buat, edit, dan lihat kalkulasi HPP
    └── Tambah Produk    ← Wizard 3-langkah
    └── Edit Produk      ← Update dengan live preview
👤 Profil Akun           ← Ganti nama, email, password
📄 Laporan (akan datang) ← Export PDF/Excel
⚙️ Pengaturan (akan datang) ← Notifikasi, tema, dll
```

### 7.2 Desain Visual

Aplikasi ini menggunakan **estetika premium modern** dengan:
- **Warna utama:** Biru Indigo + Hijau Emerald (melambangkan kepercayaan & pertumbuhan)
- **Latar belakang:** Putih bersih dengan aksen abu-abu lembut
- **Tipografi:** Font modern yang bersih dan mudah dibaca
- **Kartu data:** Rounded corners, bayangan halus, dan transisi animasi smooth
- **Responsif:** Tampilan optimal di laptop, tablet, maupun smartphone

---

## BAB 8: ROADMAP PENGEMBANGAN

### Fase 1 (Selesai ✅) — Fondasi & Kalkulasi Inti
- Database multi-tenant
- Kalkulator HPP 3 tipe
- Dashboard analitik dasar
- Tampilan premium login & landing page

### Fase 2 (Selanjutnya 🔜) — Laporan & Analitik Lanjutan
- Laporan PDF per produk
- Grafik tren margin bulanan
- Simulasi kenaikan harga
- Alert margin berbahaya

### Fase 3 — Monetisasi & Pertumbuhan
- Sistem langganan (Free / Starter / Pro / Business)
- Integrasi payment gateway (Midtrans / Xendit)
- Batas kuota per paket
- Halaman admin SaaS untuk monitor semua tenant

### Fase 4 — Ekosistem & Ekspansi
- Catatan penjualan harian & laporan laba-rugi sederhana
- Fitur berbagi HPP via WhatsApp
- Ekspor Excel
- Aplikasi mobile (Progressive Web App)

---

## BAB 9: KESIMPULAN

Anda sedang membangun sebuah **platform keuangan ringan yang fokus** — bukan aplikasi akuntansi rumit seperti Zahir atau SAP, tapi bukan pula sekadar kalkulator biasa.

**Nilai unik (Unique Value Proposition) aplikasi ini:**

> *"Pertama di Indonesia yang membantu pemilik UMKM awam mengetahui HPP produk mereka secara otomatis, tanpa perlu belajar akuntansi, hanya dengan mengisi pertanyaan sesederhana chat WhatsApp."*

Jika berhasil diluncurkan dengan baik, target pasar Anda adalah **64 juta lebih pelaku UMKM di Indonesia** yang sebagian besar masih menentukan harga jual secara perkiraan. Bahkan jika hanya 0,1% saja yang berlangganan paket Starter Rp 29.000/bulan, itu sudah setara **Rp 1,8 miliar pendapatan per bulan**.

---

*Dokumen ini disusun sebagai panduan internal pengembangan aplikasi SaaS HPP UMKM.*  
*Versi 1.0 — 19 Mei 2026*
