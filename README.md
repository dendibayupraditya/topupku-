# Topupku - Website Top-Up Game & Voucher Online

Website platform e-commerce top-up game online **Topupku** dengan desain antarmuka modern (Clean White & Royal Blue) yang diintegrasikan langsung dari desain **Google Stitch** (Project ID: `16616810134899853585`) dan mengimplementasikan seluruh kebutuhan fungsional dalam **Product Requirement Document (PRD v1.0)**.

---

## 🚀 Fitur yang Telah Diimplementasikan

### 1. Halaman Utama (`index.html`)
* **Promotional Popup Modal (PRD 3.B.2 & Alur Pengguna 4):**
  * Otomatis muncul di tengah layar 1.2 detik setelah halaman dimuat.
  * Menampilkan hitung mundur waktu promo (*countdown timer*).
  * Tombol **"Klaim Promo Sekarang"** langsung mengarahkan ke halaman checkout MLBB dengan kupon promo aktif.
  * Tombol Close (X) dan klik di luar area backdrop modal.
  * Opsi *"Jangan tampilkan lagi hari ini"* yang tersimpan di `localStorage`.
* **Dynamic Live Activity Ticker:** Menampilkan aktivitas transaksi pengguna secara bergiliran (rotasi otomatis setiap 4 detik).
* **Hero Campaign Banner Carousel:** Promo event Starlight & kartu flash deal cepat (Free Fire, PUBG Mobile, Genshin Impact).
* **Flash Sale Section:** Hitung mundur sesi flash sale real-time, sisa stok persentase terjual, dan tombol beli instan.
* **Game Catalog Interaktif:**
  * Live search bar (pencarian real-time game favorit).
  * Filter tab kategori (Semua Game, Mobile Games, PC Games, Voucher & Pulsa).
  * Kartu game responsif dengan badge promo & waktu proses 1 detik.
* **Footer & Trust Badges:** Jaminan 100% legal, pembayaran resmi, dan tombol WhatsApp CS 24/7.

---

### 2. Detail Top-Up & Checkout (`checkout.html`)
* **Dukungan Multi-Game Dinamis:**
  * Mendukung parameter URL `?game=mlbb`, `?game=ff`, `?game=pubg`, `?game=genshin`, `?game=valorant`.
  * Form input otomatis menyesuaikan tipe game (User ID + Zone ID untuk MLBB, UID + Server untuk Genshin, Player ID untuk Free Fire & PUBG).
* **Fitur Cek Nickname Akun (Cek ID Otomatis):**
  * Tombol **"Cek ID Akun"** memvalidasi akun pemain secara real-time dan menampilkan badge verifikasi resmi.
  * Modal panduan cara menemukan User ID & Zone ID.
* **Pilihan Nominal Top-Up Interaktif:**
  * Grid nominal paket item dengan harga coret (*base price*), harga diskon, dan bonus badge.
* **Pilihan Metode Pembayaran Resmi:**
  * QRIS Real-Time (Biaya admin Rp 0 / Gratis).
  * E-Wallet (GoPay, DANA, OVO, ShopeePay).
  * Virtual Account Bank (BCA, Mandiri, BRI, BNI).
  * Gerai Minimarket (Alfamart, Indomaret).
* **Kalkulasi & Kupon Diskon Real-Time:**
  * Masukkan kode kupon `FLASH50` atau `TOPUPKU` untuk mendapatkan potongan harga langsung.
  * Ringkasan pesanan sticky di desktop dengan rincian harga transparan.
* **Modal Pembayaran & Generator Faktur:**
  * Menampilkan barcode QRIS dinamis atau nomor Virtual Account unik.
  * Pesanan otomatis tersimpan ke `localStorage` sehingga langsung bisa dilacak di halaman lacak pesanan.

---

### 3. Lacak Pesanan Real-Time (`lacak.html`)
* **Pencarian Faktur & WhatsApp:**
  * Mendukung parameter otomatis `?inv=TPK-...`.
  * Pencarian invoice kustom atau menggunakan data riwayat transaksi Anda.
* **4-Step Order Progress Tracker:**
  1. Menunggu Pembayaran
  2. Pembayaran Diterima & Terverifikasi
  3. Sistem Memproses Pengisian (API Publisher Game)
  4. Transaksi Sukses & Saldo Masuk
* **Fitur Demo Interaktif:**
  * Tombol **"[Demo] Ubah Status"** untuk menguji perubahan status pesanan secara langsung.
* **Cetak Bukti Faktur:** Tombol cetak / print faktur dengan layout cetak yang bersih (*print stylesheet*).
* **Bantuan CS Langsung:** Tombol hubungi CS WhatsApp dengan teks pesan invoice otomatis.

---

## 📁 Struktur File Proyek

```
Topupku/
├── index.html                 # Halaman Beranda (Pop-up Promo, Search, Flash Sale, Katalog)
├── checkout.html              # Halaman Detail Top-Up & Checkout Interaktif
├── lacak.html                 # Halaman Lacak Status Pesanan Real-Time
├── js/
│   └── data.js                # Database Game, Nominal, Metode Bayar & Order Storage (localStorage)
├── prd.txt                    # Dokumen PRD Topupku v1.0
├── package.json               # Konfigurasi npm & script start lokal
├── stitch_designs/            # File mentah HTML/JSON hasil unduhan dari Google Stitch
│   ├── home_popup.html
│   ├── home_clean.html
│   ├── detail_checkout_mlbb.html
│   └── lacak_pesanan.html
└── .mcp.json                  # Konfigurasi Google Stitch MCP Server
```

---

## 💻 Cara Menjalankan Website

### Opsi 1: Buka Langsung di Browser
Cukup klik ganda (double click) file [index.html](file:///c:/Users/HP/OneDrive/ドキュメント/Topupku/index.html) untuk membukanya di browser favorit Anda (Google Chrome, Edge, dll).

### Opsi 2: Menggunakan Local Server (Node.js)
Jalankan perintah berikut di terminal:
```bash
npm start
```
Buka browser di `http://localhost:3000`.
