const pptxgen = require('pptxgenjs');
const path = require('path');

const pptx = new pptxgen();

// Presentation Setup
pptx.layout = 'LAYOUT_16x9';
pptx.author = 'Topupku Team';
pptx.company = 'PT Topupku Digital Nusantara';
pptx.title = 'Topupku - Platform E-Commerce Top-Up Game & Voucher Digital';
pptx.subject = 'Presentasi Produk Web Topupku';

// Color Palette
const C_BG_LIGHT = 'FAF8FF';
const C_WHITE = 'FFFFFF';
const C_PRIMARY = '004AC6';
const C_BLUE_ACCENT = '2563EB';
const C_TEXT_DARK = '131B2E';
const C_TEXT_MUTED = '5A607F';
const C_BORDER = 'E2E7FF';
const C_CARD_BG = 'F0F4FF';
const C_AMBER = 'D97706';
const C_GREEN = '059669';

// Helper for Slide Background
function applySlideBase(slide, slideNumber, totalSlides, titleText, categoryText = "TOPUPKU PRODUCT PRESENTATION") {
  // Slide background
  slide.background = { color: C_BG_LIGHT };

  // Header Bar
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6, y: 0.4, w: 12.13, h: 0.9,
    fill: { color: C_WHITE },
    line: { color: C_BORDER, width: 1 }
  });

  // Category Tag
  slide.addText(categoryText.toUpperCase(), {
    x: 0.8, y: 0.45, w: 9.0, h: 0.25,
    fontSize: 9, fontFace: 'Arial', bold: true, color: C_BLUE_ACCENT
  });

  // Main Header Title
  slide.addText(titleText, {
    x: 0.8, y: 0.7, w: 9.0, h: 0.45,
    fontSize: 18, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
  });

  // Topupku Brand Pill on Top Right
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 10.3, y: 0.55, w: 2.2, h: 0.55,
    rectRadius: 0.1, fill: { color: C_CARD_BG }, line: { color: C_PRIMARY, width: 1 }
  });
  slide.addText("TOPUPKU OFFICIAL", {
    x: 10.3, y: 0.55, w: 2.2, h: 0.55,
    fontSize: 9, fontFace: 'Arial', bold: true, color: C_PRIMARY, align: 'center'
  });

  // Footer line & pagination
  slide.addShape(pptx.ShapeType.line, {
    x: 0.6, y: 7.0, w: 12.13, h: 0,
    line: { color: C_BORDER, width: 1 }
  });

  slide.addText("Topupku v1.0 © 2026 PT Topupku Digital Nusantara | Solusi Top-Up Game Cepat & Legal", {
    x: 0.6, y: 7.05, w: 9.0, h: 0.3,
    fontSize: 9, fontFace: 'Arial', color: C_TEXT_MUTED
  });

  slide.addText(`${slideNumber} / ${totalSlides}`, {
    x: 10.5, y: 7.05, w: 2.23, h: 0.3,
    fontSize: 9, fontFace: 'Arial', color: C_TEXT_MUTED, align: 'right'
  });
}

// -----------------------------------------------------------------------------
// SLIDE 1: COVER SLIDE
// -----------------------------------------------------------------------------
{
  const s1 = pptx.addSlide();
  s1.background = { color: '0A192F' }; // Elegant Deep Navy

  // Ambient accent shape
  s1.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.15, fill: { color: C_BLUE_ACCENT }
  });

  // Badge
  s1.addShape(pptx.ShapeType.roundRect, {
    x: 1.0, y: 1.2, w: 3.2, h: 0.45,
    rectRadius: 0.1, fill: { color: '1E3A8A' }
  });
  s1.addText("PLATFORM E-COMMERCE RESMI 2026", {
    x: 1.0, y: 1.2, w: 3.2, h: 0.45,
    fontSize: 10, fontFace: 'Arial', bold: true, color: '93C5FD', align: 'center'
  });

  // Main Title
  s1.addText("TOPUPKU", {
    x: 1.0, y: 1.8, w: 11.3, h: 1.1,
    fontSize: 54, fontFace: 'Arial', bold: true, color: C_WHITE
  });

  // Subtitle
  s1.addText("Platform E-Commerce Top-Up Game & Voucher Online Terpercaya", {
    x: 1.0, y: 2.9, w: 11.3, h: 0.6,
    fontSize: 22, fontFace: 'Arial', bold: true, color: '60A5FA'
  });

  s1.addText("Integrasi Desain AI Google Stitch dengan Sistem Pemrosesan Transaksi Otomatis Real-Time (< 30 Detik) & Fitur Promosi Interaktif", {
    x: 1.0, y: 3.5, w: 10.5, h: 0.8,
    fontSize: 14, fontFace: 'Arial', color: 'CBD5E1', lineSpacing: 22
  });

  // 3 Feature Highlight Boxes
  const highlights = [
    { title: "100% Legal & Aman", desc: "Koneksi API publisher resmi Moonton, Garena, HoYoverse, Riot Games." },
    { title: "20+ Metode Bayar", desc: "QRIS Bebas Biaya Admin, E-Wallet (DANA, GoPay), VA Bank, & Gerai Minimarket." },
    { title: "Lacak Pesanan Real-Time", desc: "4-step timeline transparan & cetak bukti transaksi otomatis." }
  ];

  highlights.forEach((h, i) => {
    const xPos = 1.0 + (i * 3.8);
    s1.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 4.6, w: 3.6, h: 1.4,
      rectRadius: 0.1, fill: { color: '132644' }, line: { color: '2563EB', width: 1 }
    });
    s1.addText(h.title, {
      x: xPos + 0.2, y: 4.75, w: 3.2, h: 0.35,
      fontSize: 12, fontFace: 'Arial', bold: true, color: '93C5FD'
    });
    s1.addText(h.desc, {
      x: xPos + 0.2, y: 5.15, w: 3.2, h: 0.75,
      fontSize: 10, fontFace: 'Arial', color: 'E2E8F0'
    });
  });

  // Author details
  s1.addText("Presenter: Tim Pengembang Topupku | Berdasarkan PRD v1.0 & Desain Google Stitch", {
    x: 1.0, y: 6.5, w: 11.3, h: 0.4,
    fontSize: 11, fontFace: 'Arial', color: '94A3B8'
  });
}

// -----------------------------------------------------------------------------
// SLIDE 2: LATAR BELAKANG & PROBLEM STATEMENT
// -----------------------------------------------------------------------------
{
  const s2 = pptx.addSlide();
  applySlideBase(s2, 2, 10, "Latar Belakang & Masalah di Industri Top-Up Game", "PROBLEM STATEMENT & MARKET NEEDS");

  // Left Column: The Problems (Pain Points)
  s2.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.5, w: 5.8, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s2.addText("TANTANGAN GAMER SAAT INI (PAIN POINTS)", {
    x: 0.9, y: 1.7, w: 5.2, h: 0.35,
    fontSize: 13, fontFace: 'Arial', bold: true, color: 'DC2626'
  });

  const problems = [
    { title: "Maraknya Akun Minus / Banned", desc: "Banyak penjual ilegal menggunakan saldo hasil refund (carding) yang membahayakan akun pemain." },
    { title: "Proses Lambat & Konfirmasi Manual", desc: "Layanan konvensional membutuhkan waktu 15-60 menit dan verifikasi manual via chat admin." },
    { title: "Biaya Tersembunyi Tinggi", desc: "Banyak situs membebankan biaya admin tinggi saat checkout tanpa transparansi di awal." },
    { title: "UI Kaku & Sulit Diakses Mobile", desc: "Tampilan website rumit, lambat dimuat, dan sering terjadi salah input User ID atau Zone ID." }
  ];

  problems.forEach((p, idx) => {
    const yP = 2.2 + (idx * 1.05);
    s2.addShape(pptx.ShapeType.roundRect, {
      x: 0.9, y: yP, w: 5.2, h: 0.9,
      rectRadius: 0.08, fill: { color: 'FEF2F2' }, line: { color: 'FCA5A5', width: 0.8 }
    });
    s2.addText(`❌  ${p.title}`, {
      x: 1.05, y: yP + 0.08, w: 4.9, h: 0.28,
      fontSize: 11, fontFace: 'Arial', bold: true, color: '991B1B'
    });
    s2.addText(p.desc, {
      x: 1.05, y: yP + 0.36, w: 4.9, h: 0.48,
      fontSize: 9.5, fontFace: 'Arial', color: '4B5563'
    });
  });

  // Right Column: Topupku Vision & Solution
  s2.addShape(pptx.ShapeType.roundRect, {
    x: 6.9, y: 1.5, w: 5.8, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s2.addText("SOLUSI YANG DIHADIRKAN TOPUPKU", {
    x: 7.2, y: 1.7, w: 5.2, h: 0.35,
    fontSize: 13, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });

  const solutions = [
    { title: "Jaminan 100% Legal Moonton & Publisher", desc: "Produk dipasok langsung dari distributor resmi. Garansi uang kembali 100% jika terjadi kendala." },
    { title: "Sistem Pemrosesan Instan < 30 Detik", desc: "API settlement otomatis memproses pengiriman diamond secara real-time tanpa perlu chat admin." },
    { title: "Transparansi Biaya & QRIS Rp 0 Admin", desc: "Rincian harga transparan sejak awal pemilihan nominal dan biaya admin tertera jelas." },
    { title: "Desain Modern Clean White & Royal Blue", desc: "Antarmuka ramah pengguna standar Google Stitch dengan validasi Cek ID akun otomatis." }
  ];

  solutions.forEach((s, idx) => {
    const yS = 2.2 + (idx * 1.05);
    s2.addShape(pptx.ShapeType.roundRect, {
      x: 7.2, y: yS, w: 5.2, h: 0.9,
      rectRadius: 0.08, fill: { color: C_CARD_BG }, line: { color: C_PRIMARY, width: 0.8 }
    });
    s2.addText(`✔  ${s.title}`, {
      x: 7.35, y: yS + 0.08, w: 4.9, h: 0.28,
      fontSize: 11, fontFace: 'Arial', bold: true, color: C_PRIMARY
    });
    s2.addText(s.desc, {
      x: 7.35, y: yS + 0.36, w: 4.9, h: 0.48,
      fontSize: 9.5, fontFace: 'Arial', color: '374151'
    });
  });
}

// -----------------------------------------------------------------------------
// SLIDE 3: VALUE PROPOSITIONS (4 PILAR UTAMA)
// -----------------------------------------------------------------------------
{
  const s3 = pptx.addSlide();
  applySlideBase(s3, 3, 10, "4 Pilar Keunggulan Utama Platform Topupku", "KEY VALUE PROPOSITIONS");

  const pillars = [
    {
      no: "01",
      title: "Kecepatan Transaksi Kilat",
      badge: "Rata-rata 14.2 Detik",
      color: C_BLUE_ACCENT,
      desc: "Integrasi API publisher otomatis memungkinkan saldo game masuk dalam hitungan detik setelah pembayaran terverifikasi tanpa antrean manual.",
      points: ["Proses otomatis 24 jam nonstop", "Terkoneksi langsung ke server game", "Status pengiriman terpantau real-time"]
    },
    {
      no: "02",
      title: "Keamanan 100% Legal",
      badge: "Anti-Banned & Anti-Minus",
      color: C_GREEN,
      desc: "Setiap diamond dan voucher digital dijamin legal dari sumber distributor resmi. Melindungi keamanan akun dan aset digital gamer.",
      points: ["100% Legal & bergaransi", "Tanpa meminta password akun", "Enkripsi data pengguna SSL 256-bit"]
    },
    {
      no: "03",
      title: "Multi-Channel Pembayaran",
      badge: "20+ Pilihan Saluran",
      color: C_PRIMARY,
      desc: "Menyediakan seluruh saluran pembayaran digital terpopuler di Indonesia untuk kemudahan dan kenyamanan semua kalangan pemain.",
      points: ["QRIS Real-Time (Gratis biaya admin)", "E-Wallet (GoPay, DANA, OVO, ShopeePay)", "Virtual Account Bank & Alfamart/Indomaret"]
    },
    {
      no: "04",
      title: "Layanan Pelanggan 24/7",
      badge: "Respon < 2 Menit",
      color: C_AMBER,
      desc: "Dukungan tim Customer Support berbahasa Indonesia yang siap siaga 24 jam penuh untuk membantu setiap kendala transaksi pengguna.",
      points: ["Live Chat & WhatsApp resmi", "Bantuan investigasi invoice cepat", "Jaminan refund jika sistem gagal"]
    }
  ];

  pillars.forEach((p, idx) => {
    const xP = 0.6 + (idx * 3.08);
    s3.addShape(pptx.ShapeType.roundRect, {
      x: xP, y: 1.5, w: 2.9, h: 5.2,
      rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
    });

    // Top Badge Number
    s3.addShape(pptx.ShapeType.roundRect, {
      x: xP + 0.2, y: 1.7, w: 0.65, h: 0.45,
      rectRadius: 0.08, fill: { color: p.color }
    });
    s3.addText(p.no, {
      x: xP + 0.2, y: 1.7, w: 0.65, h: 0.45,
      fontSize: 12, fontFace: 'Arial', bold: true, color: C_WHITE, align: 'center'
    });

    // Pill status
    s3.addText(p.badge, {
      x: xP + 0.95, y: 1.75, w: 1.75, h: 0.35,
      fontSize: 8.5, fontFace: 'Arial', bold: true, color: p.color
    });

    // Title
    s3.addText(p.title, {
      x: xP + 0.2, y: 2.3, w: 2.5, h: 0.6,
      fontSize: 13, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });

    // Description
    s3.addText(p.desc, {
      x: xP + 0.2, y: 3.0, w: 2.5, h: 1.1,
      fontSize: 9.5, fontFace: 'Arial', color: C_TEXT_MUTED, lineSpacing: 14
    });

    // Bullet points
    s3.addShape(pptx.ShapeType.line, {
      x: xP + 0.2, y: 4.25, w: 2.5, h: 0,
      line: { color: C_BORDER, width: 0.8 }
    });

    s3.addText("FITUR UTAMA:", {
      x: xP + 0.2, y: 4.4, w: 2.5, h: 0.25,
      fontSize: 8.5, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });

    const bulletText = p.points.map(pt => `•  ${pt}`).join("\n\n");
    s3.addText(bulletText, {
      x: xP + 0.2, y: 4.75, w: 2.5, h: 1.8,
      fontSize: 9, fontFace: 'Arial', color: '374151', lineSpacing: 13
    });
  });
}

// -----------------------------------------------------------------------------
// SLIDE 4: DESAIN SISTEM & GOOGLE STITCH UI/UX
// -----------------------------------------------------------------------------
{
  const s4 = pptx.addSlide();
  applySlideBase(s4, 4, 10, "Integrasi Desain UI/UX & Standar Google Stitch", "DESIGN SYSTEM & FRONTEND SPECS");

  // Box 1: Design Philosophy
  s4.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.5, w: 3.8, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s4.addText("FILOSOFI DESAIN VISUAL", {
    x: 0.85, y: 1.7, w: 3.3, h: 0.35,
    fontSize: 12, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });
  s4.addText("Mengusung tema 'Clean White & Royal Blue' yang mencerminkan profesionalisme, transparansi, dan kecepatan tinggi bagi komunitas gamer modern.", {
    x: 0.85, y: 2.15, w: 3.3, h: 0.9,
    fontSize: 9.5, fontFace: 'Arial', color: C_TEXT_MUTED
  });

  // Color Swatches
  const colors = [
    { name: "Primary Blue (#004AC6)", code: "CTA, Branding, Active Tabs", bg: "004AC6", fg: "FFFFFF" },
    { name: "Accent Blue (#2563EB)", code: "Buttons & Gradient Scrim", bg: "2563EB", fg: "FFFFFF" },
    { name: "Surface Bright (#FAF8FF)", code: "Clean App Canvas Background", bg: "E2E8F0", fg: "1E293B" },
    { name: "Amber Gold (#D97706)", code: "Flash Sale & Event Badges", bg: "D97706", fg: "FFFFFF" }
  ];

  colors.forEach((c, idx) => {
    const yC = 3.15 + (idx * 0.85);
    s4.addShape(pptx.ShapeType.roundRect, {
      x: 0.85, y: yC, w: 3.3, h: 0.72,
      rectRadius: 0.06, fill: { color: c.bg }
    });
    s4.addText(c.name, {
      x: 0.95, y: yC + 0.08, w: 3.1, h: 0.25,
      fontSize: 9.5, fontFace: 'Arial', bold: true, color: c.fg
    });
    s4.addText(c.code, {
      x: 0.95, y: yC + 0.34, w: 3.1, h: 0.28,
      fontSize: 8.5, fontFace: 'Arial', color: c.fg
    });
  });

  // Box 2: Google Stitch Integration
  s4.addShape(pptx.ShapeType.roundRect, {
    x: 4.7, y: 1.5, w: 4.0, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s4.addText("INTEGRASI DARI GOOGLE STITCH", {
    x: 4.95, y: 1.7, w: 3.5, h: 0.35,
    fontSize: 12, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });
  s4.addText("Desain diambil langsung via Model Context Protocol (MCP) dari Project Stitch 16616810134899853585:", {
    x: 4.95, y: 2.15, w: 3.5, h: 0.65,
    fontSize: 9.5, fontFace: 'Arial', color: C_TEXT_MUTED
  });

  const stitchScreens = [
    { screen: "Beranda & Popup Promo", file: "home_popup.html", desc: "Hero carousel, dynamic ticker, flash deal countdown modal." },
    { screen: "Detail Checkout MLBB", file: "detail_checkout_mlbb.html", desc: "5-step order form, Cek Nickname, and sticky order summary." },
    { screen: "Lacak Pesanan Real-Time", file: "lacak_pesanan.html", desc: "Invoice lookup form & 4-step live execution stepper." },
    { screen: "Katalog & Mobile Layout", file: "home_clean.html", desc: "Responsive grid filter & touch-friendly interaction." }
  ];

  stitchScreens.forEach((sc, idx) => {
    const ySc = 2.9 + (idx * 0.9);
    s4.addShape(pptx.ShapeType.roundRect, {
      x: 4.95, y: ySc, w: 3.5, h: 0.8,
      rectRadius: 0.08, fill: { color: C_CARD_BG }, line: { color: C_BORDER, width: 0.8 }
    });
    s4.addText(`📱  ${sc.screen}`, {
      x: 5.1, y: ySc + 0.08, w: 3.2, h: 0.25,
      fontSize: 10, fontFace: 'Arial', bold: true, color: C_PRIMARY
    });
    s4.addText(sc.desc, {
      x: 5.1, y: ySc + 0.34, w: 3.2, h: 0.4,
      fontSize: 8.5, fontFace: 'Arial', color: '4B5563'
    });
  });

  // Box 3: Technical Stack
  s4.addShape(pptx.ShapeType.roundRect, {
    x: 9.0, y: 1.5, w: 3.7, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s4.addText("KOMPONEN & TIPOGRAFI", {
    x: 9.25, y: 1.7, w: 3.2, h: 0.35,
    fontSize: 12, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });

  const typographyFeatures = [
    { title: "Plus Jakarta Sans", desc: "Digunakan untuk Headings, Display Hero, dan Price Display (tegas & modern)." },
    { title: "Inter & Roboto", desc: "Untuk body text, data akun, nomor rekening, dan label tombol (keterbacaan tinggi)." },
    { title: "Material Symbols Outlined", desc: "Icon visual konsisten untuk status verifikasi, timer, bantuan CS, & navigasi." },
    { title: "Tailwind CSS Utility Engine", desc: "Sistem desain modular dan responsif dengan performa loading cepat tanpa bloat." }
  ];

  typographyFeatures.forEach((tf, idx) => {
    const yTf = 2.2 + (idx * 1.1);
    s4.addText(`✦  ${tf.title}`, {
      x: 9.25, y: yTf, w: 3.2, h: 0.3,
      fontSize: 10.5, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });
    s4.addText(tf.desc, {
      x: 9.45, y: yTf + 0.3, w: 3.0, h: 0.65,
      fontSize: 9, fontFace: 'Arial', color: C_TEXT_MUTED
    });
  });
}

// -----------------------------------------------------------------------------
// SLIDE 5: FITUR HALAMAN UTAMA (INDEX.HTML)
// -----------------------------------------------------------------------------
{
  const s5 = pptx.addSlide();
  applySlideBase(s5, 5, 10, "Fitur Unggulan Halaman Utama (Homepage)", "CORE WEBSITE FEATURES");

  const homeFeatures = [
    {
      title: "1. Promotional Modal Popup (PRD 3.B.2)",
      desc: "Modal penawaran otomatis muncul 1.2 detik setelah halaman dimuat dengan animasi fade-in.",
      details: [
        "Hitung mundur waktu promo real-time (ticking timer).",
        "Tombol 'Klaim Promo Sekarang' langsung menuju checkout dengan kode diskon.",
        "Opsi 'Jangan tampilkan lagi hari ini' tersimpan di localStorage browser."
      ],
      tag: "Conversion Driver"
    },
    {
      title: "2. Live Dynamic Activity Ticker",
      desc: "Menampilkan transaksi gamer lain yang terjadi secara real-time untuk membangun social proof.",
      details: [
        "Rotasi otomatis notifikasi pembelian setiap 4 detik.",
        "Menampilkan username tersamar (@alif***) & nominal item.",
        "Status server 99.98% normal terverifikasi."
      ],
      tag: "Social Proof"
    },
    {
      title: "3. Flash Sale Kilat & Countdown",
      desc: "Sesi penawaran harga terpotong drastis dengan pembatasan kuota dan waktu.",
      details: [
        "Sesi waktu terbatas (misal 14:00 - 18:00 WIB).",
        "Bar persentase kuota terjual real-time (misal 88% Terjual).",
        "Tombol Beli Sekarang dengan potongan harga langsung hingga 40%."
      ],
      tag: "Urgency & FOMO"
    },
    {
      title: "4. Katalog Game & Live Search",
      desc: "Eksplorasi katalog multi-game populer dengan pencarian instan tanpa refresh halaman.",
      details: [
        "Filter cepat kategori: Mobile Games, PC Games, Voucher.",
        "Pencarian instan dengan shortcut keyboard (Ctrl+K).",
        "Koleksi game: MLBB, Free Fire, PUBG, Genshin, Valorant, dll."
      ],
      tag: "Seamless Discovery"
    }
  ];

  homeFeatures.forEach((hf, idx) => {
    const xPos = 0.6 + (idx % 2 * 6.2);
    const yPos = 1.5 + (Math.floor(idx / 2) * 2.65);

    s5.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: yPos, w: 5.9, h: 2.45,
      rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
    });

    s5.addShape(pptx.ShapeType.roundRect, {
      x: xPos + 4.3, y: yPos + 0.2, w: 1.4, h: 0.35,
      rectRadius: 0.08, fill: { color: C_CARD_BG }
    });
    s5.addText(hf.tag, {
      x: xPos + 4.3, y: yPos + 0.2, w: 1.4, h: 0.35,
      fontSize: 8, fontFace: 'Arial', bold: true, color: C_PRIMARY, align: 'center'
    });

    s5.addText(hf.title, {
      x: xPos + 0.3, y: yPos + 0.2, w: 3.9, h: 0.35,
      fontSize: 12, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });

    s5.addText(hf.desc, {
      x: xPos + 0.3, y: yPos + 0.6, w: 5.3, h: 0.45,
      fontSize: 9.5, fontFace: 'Arial', color: C_TEXT_MUTED
    });

    const detailBullets = hf.details.map(d => `✔  ${d}`).join("\n");
    s5.addText(detailBullets, {
      x: xPos + 0.3, y: yPos + 1.1, w: 5.3, h: 1.2,
      fontSize: 9, fontFace: 'Arial', color: '374151', lineSpacing: 15
    });
  });
}

// -----------------------------------------------------------------------------
// SLIDE 6: ALUR TRANSAKSI & CHECKOUT FLOW (CHECKOUT.HTML)
// -----------------------------------------------------------------------------
{
  const s6 = pptx.addSlide();
  applySlideBase(s6, 6, 10, "Alur Pembelian & Checkout Flow Terintegrasi", "CHECKOUT FLOW & SECURITY");

  const steps = [
    {
      step: "Langkah 1",
      title: "Input Data Akun",
      desc: "Form input adaptif sesuai jenis game (User ID + Zone ID untuk MLBB, UID Server untuk Genshin).",
      action: "Fitur Cek Nickname Otomatis memvalidasi nama akun secara real-time untuk mencegah salah kirim."
    },
    {
      step: "Langkah 2",
      title: "Pilih Nominal Top-Up",
      desc: "Grid pilihan nominal lengkap mulai dari paket hemat harian hingga paket turnamen ribuan diamond.",
      action: "Menampilkan harga coret, persentase diskon, dan bonus diamond secara transparan."
    },
    {
      step: "Langkah 3",
      title: "Pilih Metode Pembayaran",
      desc: "20+ opsi pembayaran resmi: QRIS Real-Time, E-Wallet (GoPay, DANA, OVO), VA Bank, & Minimarket.",
      action: "Kalkulasi otomatis biaya admin secara real-time (QRIS Rp 0 biaya admin)."
    },
    {
      step: "Langkah 4",
      title: "WhatsApp & Konfirmasi",
      desc: "Input nomor WhatsApp aktif untuk menerima invoice dan notifikasi pengiriman pesanan.",
      action: "Input kupon promo (misal 'FLASH50') memotong total tagihan secara instan."
    }
  ];

  steps.forEach((st, idx) => {
    const xPos = 0.6 + (idx * 3.08);
    s6.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 1.5, w: 2.9, h: 3.1,
      rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
    });

    s6.addShape(pptx.ShapeType.roundRect, {
      x: xPos + 0.2, y: 1.7, w: 1.1, h: 0.35,
      rectRadius: 0.08, fill: { color: C_PRIMARY }
    });
    s6.addText(st.step, {
      x: xPos + 0.2, y: 1.7, w: 1.1, h: 0.35,
      fontSize: 9, fontFace: 'Arial', bold: true, color: C_WHITE, align: 'center'
    });

    s6.addText(st.title, {
      x: xPos + 0.2, y: 2.15, w: 2.5, h: 0.5,
      fontSize: 12, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });

    s6.addText(st.desc, {
      x: xPos + 0.2, y: 2.7, w: 2.5, h: 0.8,
      fontSize: 9, fontFace: 'Arial', color: C_TEXT_MUTED
    });

    s6.addShape(pptx.ShapeType.rect, {
      x: xPos + 0.2, y: 3.55, w: 2.5, h: 0.85,
      fill: { color: C_CARD_BG }
    });
    s6.addText(st.action, {
      x: xPos + 0.25, y: 3.6, w: 2.4, h: 0.75,
      fontSize: 8.5, fontFace: 'Arial', color: C_PRIMARY, bold: true
    });
  });

  // Bottom Box: Modal Payment & Invoice Generator
  s6.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 4.8, w: 12.13, h: 1.9,
    rectRadius: 0.1, fill: { color: '1E293B' }
  });

  s6.addText("MODAL PEMBAYARAN & GENERATOR INVOICE OTOMATIS", {
    x: 0.9, y: 5.0, w: 7.0, h: 0.3,
    fontSize: 12, fontFace: 'Arial', bold: true, color: '93C5FD'
  });

  s6.addText("Saat pengguna menekan 'Beli Sekarang', sistem langsung menghasilkan nomor faktur unik (contoh: TPK-20261012-9982) dan menampilkan barcode QRIS atau nomor Virtual Account unik.", {
    x: 0.9, y: 5.35, w: 7.5, h: 0.65,
    fontSize: 9.5, fontFace: 'Arial', color: 'E2E8F0', lineSpacing: 15
  });

  s6.addText("Data pesanan otomatis tersimpan di LocalStorage database browser, memungkinkan pengguna langsung beralih ke halaman Lacak Pesanan untuk memantau status secara live.", {
    x: 0.9, y: 6.0, w: 7.5, h: 0.55,
    fontSize: 9.5, fontFace: 'Arial', color: '94A3B8'
  });

  // Highlight stats badge on bottom right
  s6.addShape(pptx.ShapeType.roundRect, {
    x: 8.8, y: 5.0, w: 3.6, h: 1.5,
    rectRadius: 0.08, fill: { color: '0F172A' }, line: { color: '38BDF8', width: 1 }
  });
  s6.addText("KEUNGGULAN SISTEM CHECKOUT", {
    x: 9.0, y: 5.15, w: 3.2, h: 0.25,
    fontSize: 9, fontFace: 'Arial', bold: true, color: '38BDF8'
  });
  s6.addText("• Validasi Nickname otomatis\n• Dukungan Kupon Diskon dinamis\n• Terhubung langsung ke halaman Lacak", {
    x: 9.0, y: 5.45, w: 3.2, h: 0.95,
    fontSize: 9, fontFace: 'Arial', color: C_WHITE, lineSpacing: 14
  });
}

// -----------------------------------------------------------------------------
// SLIDE 7: SISTEM LACAK PESANAN REAL-TIME (LACAK.HTML)
// -----------------------------------------------------------------------------
{
  const s7 = pptx.addSlide();
  applySlideBase(s7, 7, 10, "Sistem Pelacakan Status Pesanan Real-Time", "REAL-TIME ORDER TRACKING");

  // Left Box: Stepper 4 Tahap
  s7.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.5, w: 7.5, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s7.addText("4-STEP LIVE PROGRESSION TRACKER", {
    x: 0.9, y: 1.7, w: 6.9, h: 0.35,
    fontSize: 13, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });
  s7.addText("Transparansi alur pesanan dari faktur diterbitkan hingga item mendarat di akun game pengguna:", {
    x: 0.9, y: 2.1, w: 6.9, h: 0.4,
    fontSize: 9.5, fontFace: 'Arial', color: C_TEXT_MUTED
  });

  const timeline = [
    { no: "1", title: "Menunggu Pembayaran", desc: "Faktur terbit, barcode QRIS / nomor Virtual Account aktif siap dibayarkan.", status: "Pending Payment" },
    { no: "2", title: "Pembayaran Diterima & Terverifikasi", desc: "Sistem mendeteksi dana masuk secara otomatis tanpa perlu konfirmasi manual.", status: "Payment Verified" },
    { no: "3", title: "Proses Pengisian Server Game", desc: "API settlement berkomunikasi langsung dengan server publisher game.", status: "Processing API" },
    { no: "4", title: "Transaksi Sukses & Saldo Masuk", desc: "Diamond / item berhasil masuk ke akun pemain dan nomor referensi terbit.", status: "Delivered & Success" }
  ];

  timeline.forEach((tl, idx) => {
    const yTl = 2.6 + (idx * 0.95);
    s7.addShape(pptx.ShapeType.roundRect, {
      x: 0.9, y: yTl, w: 0.55, h: 0.55,
      rectRadius: 0.08, fill: { color: idx === 3 ? C_GREEN : C_PRIMARY }
    });
    s7.addText(tl.no, {
      x: 0.9, y: yTl, w: 0.55, h: 0.55,
      fontSize: 12, fontFace: 'Arial', bold: true, color: C_WHITE, align: 'center'
    });

    s7.addText(tl.title, {
      x: 1.6, y: yTl, w: 4.3, h: 0.28,
      fontSize: 11, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });
    s7.addText(tl.desc, {
      x: 1.6, y: yTl + 0.26, w: 4.5, h: 0.55,
      fontSize: 8.5, fontFace: 'Arial', color: C_TEXT_MUTED
    });

    s7.addShape(pptx.ShapeType.roundRect, {
      x: 6.2, y: yTl + 0.1, w: 1.9, h: 0.35,
      rectRadius: 0.08, fill: { color: idx === 3 ? 'D1FAE5' : C_CARD_BG }
    });
    s7.addText(tl.status, {
      x: 6.2, y: yTl + 0.1, w: 1.9, h: 0.35,
      fontSize: 8, fontFace: 'Arial', bold: true, color: idx === 3 ? C_GREEN : C_PRIMARY, align: 'center'
    });
  });

  // Right Box: Fitur Pendukung Lacak Pesanan
  s7.addShape(pptx.ShapeType.roundRect, {
    x: 8.4, y: 1.5, w: 4.33, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s7.addText("FITUR INTERAKTIF LACAK", {
    x: 8.65, y: 1.7, w: 3.8, h: 0.35,
    fontSize: 12, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });

  const lacakFeatures = [
    { title: "Pencarian Multi-Metode", desc: "Cari status menggunakan Nomor Faktur (TPK-20261012-9982) atau Nomor WhatsApp saat pembelian." },
    { title: "Cetak Bukti Faktur (Print-Ready)", desc: "Tombol cetak otomatis mengaktifkan print stylesheet bersih tanpa elemen header/footer untuk arsip pengguna." },
    { title: "Simulasi Demo Pengujian", desc: "Tombol [Demo] Ubah Status memungkinkan penguji melihat transisi status dari Menunggu ke Sukses secara interaktif." },
    { title: "WhatsApp CS Terhubung Otomatis", desc: "Tombol Bantuan WhatsApp otomatis menyertakan nomor invoice dan nama item pesanan ke pesan chat." }
  ];

  lacakFeatures.forEach((lf, idx) => {
    const yLf = 2.2 + (idx * 1.1);
    s7.addText(`✔  ${lf.title}`, {
      x: 8.65, y: yLf, w: 3.8, h: 0.28,
      fontSize: 10.5, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });
    s7.addText(lf.desc, {
      x: 8.85, y: yLf + 0.3, w: 3.6, h: 0.65,
      fontSize: 8.5, fontFace: 'Arial', color: C_TEXT_MUTED
    });
  });
}

// -----------------------------------------------------------------------------
// SLIDE 8: ARSITEKTUR TEKNOLOGI & KEAMANAN
// -----------------------------------------------------------------------------
{
  const s8 = pptx.addSlide();
  applySlideBase(s8, 8, 10, "Arsitektur Teknologi, Stack, & Keamanan Sistem", "TECH STACK & ARCHITECTURE");

  const techStack = [
    {
      layer: "FRONTEND LAYER",
      tech: "HTML5 Semantik + Tailwind CSS + Vanilla ES6+",
      points: [
        "Desain responsif tanpa framework berat (kecepatan load < 1 detik).",
        "Tipografi Google Fonts: Plus Jakarta Sans & Inter.",
        "Icons sistem Material Symbols Outlined."
      ]
    },
    {
      layer: "DATABASE & CLIENT STORAGE",
      tech: "LocalStorage Engine Data Persistence",
      points: [
        "OrderStorage helper untuk menyimpan transaksi secara persisten.",
        "Mendukung riwayat order, pencarian faktur, dan status update.",
        "Manajemen preferensi 'Jangan tampilkan popup lagi hari ini'."
      ]
    },
    {
      layer: "SERVER & GATEWAY LAYER",
      tech: "Node.js Built-In HTTP Server (server.js)",
      points: [
        "Server lokal zero-dependency pada port 3000.",
        "Static file streaming dengan deteksi MIME types lengkap.",
        "Koneksi Model Context Protocol (MCP) ke Google Stitch API."
      ]
    },
    {
      layer: "SECURITY & RELIABILITY",
      tech: "Enterprise-Grade Client Security Standard",
      points: [
        "Enkripsi transfer data SSL/TLS 256-bit.",
        "Validasi form ketat mencegah injeksi karakter dan salah kirim.",
        "Zero Account Password: Hanya membutuhkan User ID/Zone ID publik."
      ]
    }
  ];

  techStack.forEach((ts, idx) => {
    const xPos = 0.6 + (idx % 2 * 6.2);
    const yPos = 1.5 + (Math.floor(idx / 2) * 2.65);

    s8.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: yPos, w: 5.9, h: 2.45,
      rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
    });

    s8.addText(ts.layer, {
      x: xPos + 0.3, y: yPos + 0.2, w: 5.3, h: 0.25,
      fontSize: 9, fontFace: 'Arial', bold: true, color: C_BLUE_ACCENT
    });

    s8.addText(ts.tech, {
      x: xPos + 0.3, y: yPos + 0.45, w: 5.3, h: 0.35,
      fontSize: 12, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });

    const bText = ts.points.map(p => `•  ${p}`).join("\n\n");
    s8.addText(bText, {
      x: xPos + 0.3, y: yPos + 0.9, w: 5.3, h: 1.4,
      fontSize: 9, fontFace: 'Arial', color: '374151', lineSpacing: 14
    });
  });
}

// -----------------------------------------------------------------------------
// SLIDE 9: TARGET PASAR & MODEL BISNIS
// -----------------------------------------------------------------------------
{
  const s9 = pptx.addSlide();
  applySlideBase(s9, 9, 10, "Peluang Pasar, Target Audiens, & Model Bisnis", "MARKET POTENTIAL & REVENUE MODEL");

  // Left: Target Market
  s9.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 1.5, w: 5.8, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s9.addText("TARGET AUDIENS POTENSIAL (INDONESIA)", {
    x: 0.85, y: 1.7, w: 5.3, h: 0.35,
    fontSize: 12, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });

  const targets = [
    { title: "Mobile & Casual Gamers (12 - 30 Tahun)", desc: "Pemain aktif Mobile Legends, Free Fire, dan PUBG Mobile yang membutuhkan top-up instan untuk Starlight Pass, skin hero, dan gacha event." },
    { title: "Hardcore & Competitive Gamers", desc: "Pemain Genshin Impact, Valorant, dan PC gaming yang mengutamakan legalitas akun dan keamanan transaksi tanpa risiko kena banned." },
    { title: "Reseller & Jasa Joki Game", desc: "Mitra independen yang melakukan transaksi bernilai besar secara rutin dan mengandalkan kecepatan proses sistem di bawah 30 detik." }
  ];

  targets.forEach((t, idx) => {
    const yT = 2.2 + (idx * 1.4);
    s9.addShape(pptx.ShapeType.roundRect, {
      x: 0.85, y: yT, w: 5.3, h: 1.25,
      rectRadius: 0.08, fill: { color: C_CARD_BG }
    });
    s9.addText(`🎯  ${t.title}`, {
      x: 1.0, y: yT + 0.1, w: 5.0, h: 0.3,
      fontSize: 11, fontFace: 'Arial', bold: true, color: C_TEXT_DARK
    });
    s9.addText(t.desc, {
      x: 1.0, y: yT + 0.42, w: 5.0, h: 0.75,
      fontSize: 9, fontFace: 'Arial', color: '4B5563', lineSpacing: 14
    });
  });

  // Right: Revenue Model
  s9.addShape(pptx.ShapeType.roundRect, {
    x: 6.9, y: 1.5, w: 5.8, h: 5.2,
    rectRadius: 0.1, fill: { color: C_WHITE }, line: { color: C_BORDER, width: 1 }
  });
  s9.addText("MODEL MONETISASI & REVENUE STREAMS", {
    x: 7.15, y: 1.7, w: 5.3, h: 0.35,
    fontSize: 12, fontFace: 'Arial', bold: true, color: C_PRIMARY
  });

  const revenues = [
    { title: "Margin Penjualan Produk (Product Markup)", desc: "Selisih harga beli grosir dari distributor resmi dengan harga jual eceran kompetitif kepada gamer." },
    { title: "Program Kemitraan Reseller VIP", desc: "Biaya berlangganan dan skema tiering harga khusus bagi pelaku bisnis top-up dan reseller regional." },
    { title: "Promosi Event Sponsor Game Publisher", desc: "Kerjasama banner hero showcase, kartu promosi flash sale, dan kampanye produk baru dari publisher game." }
  ];

  revenues.forEach((r, idx) => {
    const yR = 2.2 + (idx * 1.4);
    s9.addShape(pptx.ShapeType.roundRect, {
      x: 7.15, y: yR, w: 5.3, h: 1.25,
      rectRadius: 0.08, fill: { color: 'F0FDF4' }, line: { color: 'BBF7D0', width: 1 }
    });
    s9.addText(`💰  ${r.title}`, {
      x: 7.3, y: yR + 0.1, w: 5.0, h: 0.3,
      fontSize: 11, fontFace: 'Arial', bold: true, color: C_GREEN
    });
    s9.addText(r.desc, {
      x: 7.3, y: yR + 0.42, w: 5.0, h: 0.75,
      fontSize: 9, fontFace: 'Arial', color: '374151', lineSpacing: 14
    });
  });
}

// -----------------------------------------------------------------------------
// SLIDE 10: PENUTUP & KESIMPULAN
// -----------------------------------------------------------------------------
{
  const s10 = pptx.addSlide();
  s10.background = { color: '0A192F' };

  s10.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: 13.33, h: 0.15, fill: { color: C_BLUE_ACCENT }
  });

  // Badge
  s10.addShape(pptx.ShapeType.roundRect, {
    x: 4.8, y: 1.2, w: 3.7, h: 0.45,
    rectRadius: 0.1, fill: { color: '1E3A8A' }
  });
  s10.addText("TOPUPKU OFFICIAL SUMMARY", {
    x: 4.8, y: 1.2, w: 3.7, h: 0.45,
    fontSize: 10, fontFace: 'Arial', bold: true, color: '93C5FD', align: 'center'
  });

  // Center Headline
  s10.addText("Siap Merevolusi Transaksi Game Online", {
    x: 1.0, y: 1.8, w: 11.3, h: 0.8,
    fontSize: 36, fontFace: 'Arial', bold: true, color: C_WHITE, align: 'center'
  });

  s10.addText("Kombinasi sempurna antara estetika UI modern standar Google Stitch, kecepatan transaksi < 30 detik, serta jaminan 100% legal untuk gamer di seluruh Indonesia.", {
    x: 2.0, y: 2.7, w: 9.3, h: 0.7,
    fontSize: 13, fontFace: 'Arial', color: 'CBD5E1', align: 'center', lineSpacing: 20
  });

  // 3 Summary Cards
  const summaries = [
    { title: "Desain Google Stitch", sub: "Clean White & Royal Blue", desc: "Tampilan modern, responsif, dan telah terverifikasi standar PRD v1.0." },
    { title: "Fungsional & Interaktif", sub: "Checkout, Promo, & Lacak", desc: "Validasi Nickname real-time, QRIS Rp 0 fee, dan 4-tahap pelacakan live." },
    { title: "Siap Digunakan & Diuji", sub: "Local Server Node.js", desc: "Berjalan stabil di http://localhost:3000 dengan data persisten." }
  ];

  summaries.forEach((sm, idx) => {
    const xPos = 1.0 + (idx * 3.8);
    s10.addShape(pptx.ShapeType.roundRect, {
      x: xPos, y: 3.6, w: 3.6, h: 1.8,
      rectRadius: 0.1, fill: { color: '132644' }, line: { color: '2563EB', width: 1 }
    });
    s10.addText(sm.title, {
      x: xPos + 0.2, y: 3.8, w: 3.2, h: 0.3,
      fontSize: 13, fontFace: 'Arial', bold: true, color: '93C5FD', align: 'center'
    });
    s10.addText(sm.sub, {
      x: xPos + 0.2, y: 4.15, w: 3.2, h: 0.25,
      fontSize: 9.5, fontFace: 'Arial', bold: true, color: '38BDF8', align: 'center'
    });
    s10.addText(sm.desc, {
      x: xPos + 0.2, y: 4.45, w: 3.2, h: 0.8,
      fontSize: 9.5, fontFace: 'Arial', color: 'E2E8F0', align: 'center'
    });
  });

  // CTA Links
  s10.addShape(pptx.ShapeType.roundRect, {
    x: 3.5, y: 5.7, w: 6.3, h: 0.9,
    rectRadius: 0.1, fill: { color: C_PRIMARY }
  });
  s10.addText("🌐 Demo Web: http://localhost:3000   |   📞 CS WhatsApp: 0812-3456-7890", {
    x: 3.5, y: 5.7, w: 6.3, h: 0.9,
    fontSize: 12, fontFace: 'Arial', bold: true, color: C_WHITE, align: 'center'
  });
}

// Generate Presentation File
const outputPath = path.join(__dirname, 'Topupku_Presentasi_Web.pptx');
pptx.writeFile({ fileName: outputPath })
  .then(fileName => {
    console.log(`PPTX berhasil dibuat: ${fileName}`);
  })
  .catch(err => {
    console.error(`Gagal membuat PPTX: ${err}`);
  });
