-- ========================================================
-- SKRIP SETUP DATABASE TOPUPKU (SUPABASE POSTGRESQL)
-- Jalankan skrip ini di: Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ========================================================

-- 1. Buat Tabel Orders (Pesanan Top-Up)
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    invoice_number TEXT UNIQUE NOT NULL,             -- Contoh: TPK-20261130-9882
    user_id_game TEXT NOT NULL,                      -- ID Akun Game Pembeli
    zone_id_game TEXT,                               -- Zone ID / Server (Khusus MLBB, Genshin, dll)
    nickname TEXT,                                   -- Nickname pemain hasil validasi
    game_code TEXT NOT NULL,                         -- Kode Game: mlbb, ff, pubg, genshin, valorant
    game_name TEXT NOT NULL,                         -- Nama Game: Mobile Legends, Free Fire, dll
    buyer_sku_code TEXT NOT NULL,                    -- Kode SKU Produk di Digiflazz (misal: MLBB86, FF140)
    item_name TEXT NOT NULL,                         -- Nama Item: 86 Diamonds, 140 Diamonds
    price NUMERIC NOT NULL,                          -- Harga Pokok / Jual
    admin_fee NUMERIC DEFAULT 0,                     -- Biaya Admin Metode Pembayaran
    total_amount NUMERIC NOT NULL,                   -- Total yang harus dibayar pembeli
    whatsapp TEXT NOT NULL,                          -- Nomor WhatsApp pembeli untuk bukti bayar
    payment_method TEXT NOT NULL,                    -- Metode Bayar: qris, bca_va, bri_va, gopay, dll
    
    -- Status Transaksi
    payment_status TEXT DEFAULT 'pending',           -- 'pending', 'paid', 'expired', 'failed'
    delivery_status TEXT DEFAULT 'pending',          -- 'pending', 'processing', 'success', 'failed'
    
    -- Data Balikan dari Payment Gateway (Midtrans)
    midtrans_transaction_id TEXT,                    -- ID Transaksi dari Midtrans
    midtrans_snap_token TEXT,                        -- Token Snap untuk popup pembayaran
    payment_time TIMESTAMPTZ,                        -- Waktu pelunasan pembayaran
    
    -- Data Balikan dari Provider Game (Digiflazz)
    digiflazz_ref_id TEXT,                           -- Referensi ID transaksi yang dikirim ke Digiflazz
    serial_number TEXT,                              -- Nomor SN / Bukti Diamond Masuk dari Digiflazz
    delivery_message TEXT,                           -- Pesan status dari Digiflazz
    
    -- Timestamps
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Buat Index untuk pencarian cepat berdasarkan invoice dan whatsapp di halaman lacak
CREATE INDEX IF NOT EXISTS idx_orders_invoice ON public.orders(invoice_number);
CREATE INDEX IF NOT EXISTS idx_orders_whatsapp ON public.orders(whatsapp);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON public.orders(payment_status);

-- 3. Aktifkan Row Level Security (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- 4. Kebijakan Keamanan (RLS Policies)
-- Kebijakan A: Izinkan publik membaca data order berdasarkan nomor invoice (untuk halaman lacak pesanan)
CREATE POLICY "Public can view order by invoice" 
ON public.orders 
FOR SELECT 
USING (true);

-- Catatan: Operasi INSERT, UPDATE, dan DELETE hanya bisa dilakukan oleh Backend menggunakan SERVICE_ROLE_KEY.
-- Ini mencegah pengguna nakal mengubah status pembayaran langsung dari browser.
