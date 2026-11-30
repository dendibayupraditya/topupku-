// Database Mock & Master Data Topupku
const TOPUPKU_DATA = {
  games: {
    mlbb: {
      id: "mlbb",
      name: "Mobile Legends: Bang Bang",
      publisher: "Moonton",
      category: "mobile",
      isPopular: true,
      badge: "PROMO 50%",
      badgeClass: "bg-error text-on-error",
      processTime: "Proses 1 Detik",
      bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXklaOScM_p4Tq-0HntKAcK35s0p2eg3vAnDmSkHjQ9s3JfvxjBpF4AKT3DVtVPJzMDTqRATvfsZxHDwL_O29oJxU_7ILoItpPcJQo4tYtFUbzN5D291gYBVAaUelvelc9iCE90j4UolFOjpH0-3uuojAlc1nk4HS01gy3W9izRJGfgUZf-UKPA1eLhHuUSCg6J3H_5dHhoucQnFv-hl9Ba2QX99spk-ta1aeZP0D5h2W2bdwx73fGhg",
      iconImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA83AjBZmWl6By9rVS8QZDaxdZSipZHiyi48P-Js3jCPNKprbeFXYOTfPBchFiDdkTrl6FvVK4NNyLqx-3Bggi71F7iO4qWZape9LFkMWhYHoG5_gLUv7A_-EOiK-mbh2P7ugx6Nq8UsHjCYnBAILNrZX4QM0F7mGTtpfccVo_1EvOlx5mwD4t0CFc4aSQIKfxBHtTPMBwxO5ryCHjlttK1wERgMdzCQ7t7ob0suXSodBVuJoWcKFwQRg",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2d9_EWNGuGGYtX7lYNdsAu-7v6K66cHhltCQVNKUp9GojEJjIDwhuYXsdds-RzF55caQEnMzzis_WCaGJLZknKv-1CqhSksq9PyzxLTlxDmuLR-1i9MlTHO_-XH3VTuerMPVNn0NpKuwxVOcNUVx9dMm1BzKfg8A9Hem59_etwL7l3L2pCKzNzb5qf3NtxzgBP0TTzoiLa1CfEwJCXc_S_d5T02BgsBqQy4hxWkxLWnCyU-niUYkWJQ",
      idType: "double", // User ID & Zone ID
      idLabel1: "User ID",
      idLabel2: "Zone ID",
      idPlaceholder1: "Contoh: 12345678",
      idPlaceholder2: "Contoh: 2026",
      denominations: [
        { id: "mlbb-86", name: "86 Diamonds", basePrice: 20000, price: 19800, bonus: "+8 Bonus", isFlash: true },
        { id: "mlbb-172", name: "172 Diamonds", basePrice: 42000, price: 38500, bonus: "+16 Bonus" },
        { id: "mlbb-257", name: "257 Diamonds", basePrice: 65000, price: 58000, bonus: "+25 Bonus" },
        { id: "mlbb-344", name: "344 Diamonds", basePrice: 88000, price: 76500, bonus: "+36 Bonus" },
        { id: "mlbb-429", name: "429 Diamonds", basePrice: 110000, price: 95000, bonus: "+45 Bonus" },
        { id: "mlbb-706", name: "706 + 68 Diamonds", basePrice: 195000, price: 135000, bonus: "FLASH 50%", isFlash: true, isPopular: true },
        { id: "mlbb-wp", name: "Weekly Diamond Pass", basePrice: 32000, price: 27500, bonus: "Best Deal", isPopular: true },
        { id: "mlbb-2195", name: "2195 Diamonds", basePrice: 560000, price: 475000, bonus: "+230 Bonus" },
        { id: "mlbb-twilight", name: "Twilight Pass", basePrice: 155000, price: 142000, bonus: "Exclusive" }
      ]
    },
    ff: {
      id: "ff",
      name: "Free Fire",
      publisher: "Garena",
      category: "mobile",
      isPopular: true,
      badge: "BEST SELLER",
      badgeClass: "bg-tertiary-container text-on-tertiary-container",
      processTime: "Proses 1 Detik",
      bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoaz3NyWVGsGK1lB4V2aOmnhfpG2J8wcBEsRiIy5wMhKqBdnJMF8lGwKFL8Aukm48TJE0jRGHo-8qWaxldhSwitEEK3IX4QIWUHsfieB0eAx53dyjHUh5mMu1qZOpi18URfWZjp0u-hNfzf6HZbErvsMjgJsdTodHVosWohr_Cop92cX0dddMVr6fa8Yd5VZnlaf7eZuxxdaxSJ8zoII7fR07sbe-jSwH4BSBgk8IOrtVdd9OFB0bJSQ",
      iconImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuATDD0CemIz5EV0WOlPoRCD8UsMLbSemtqbztPMuAgmMzqqikBvhDJtnbny-n-Y7sKiWMl9EibZ6_BmyTfMZNtvQwz0mdpoCTgKuHolrJF3Xh4WNICm-1q8Jrnsqn2NMccWwuCVu3zVUXJI3WIEGW0umKCVI92dqwk9GPNszB8pDe0oosVhOl5Fqzdhfjt7GlfyHPAvrNM2wq4bc7wRXJHTtrbrPxBIeocX3r7PTKhhfdLBgUPw84aAHA",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuARD6vIZlJLlt7h9ZqYOhKPAtc3fcxhO823xC_eHTWNXf8rqRJQEbugMkMmp01_2Sflziu-20Y-FivgFpM8LeRdJXCw79hEHd1ktBVk6muqRxEqqTjXBTNErQQnTuJ-wDGf4VSNmu2PEHZJBN6NYhNraA1n41QL2ig8aAJcTIRbUloKdm43tvnftFwUOsK6EH-dzDXUoMrLSd6Am2EOvEuwJ-_Gwd8yg7ZLPkfb22eSmgD6maZGYYOKvA",
      idType: "single",
      idLabel1: "Player ID",
      idPlaceholder1: "Contoh: 827461947",
      denominations: [
        { id: "ff-70", name: "70 Diamonds", basePrice: 12000, price: 9500, bonus: "+5 Bonus" },
        { id: "ff-140", name: "140 Diamonds", basePrice: 30000, price: 18000, bonus: "FLASH 40%", isFlash: true },
        { id: "ff-355", name: "355 Diamonds", basePrice: 55000, price: 46000, bonus: "+35 Bonus" },
        { id: "ff-720", name: "720 Diamonds", basePrice: 110000, price: 92000, bonus: "+70 Bonus", isPopular: true },
        { id: "ff-1450", name: "1450 Diamonds", basePrice: 220000, price: 184000, bonus: "+145 Bonus" },
        { id: "ff-member-week", name: "Membership Mingguan", basePrice: 35000, price: 29000, bonus: "Hemat 4x" }
      ]
    },
    pubg: {
      id: "pubg",
      name: "PUBG Mobile",
      publisher: "Level Infinite",
      category: "mobile",
      isPopular: true,
      badge: "ROYALE PASS",
      badgeClass: "bg-primary-container text-on-primary",
      processTime: "Proses 1 Detik",
      bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7KIvGTgqvH4sWB9sbclDm3_TSUfFbZ6rIAQpejA9_B75jLX_pfr8VFic1CzOm-m-HZWZJKkXebrl_4sv-_c-zDKlC1y-n866t17hxZWdEpZ7HeoUAbp-miatHqMld6uqq7-eyyedn7AS6T0To7MX17ioujG2-Xy1_lkFvSMuF25lRaN9OrUvXlOhBhS_V5jPBYNE2b9NzNL1RyCbdGD71NzV6L7JYNsn4q5-oJo3tr2TtGqTXDZwuKw",
      iconImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7KIvGTgqvH4sWB9sbclDm3_TSUfFbZ6rIAQpejA9_B75jLX_pfr8VFic1CzOm-m-HZWZJKkXebrl_4sv-_c-zDKlC1y-n866t17hxZWdEpZ7HeoUAbp-miatHqMld6uqq7-eyyedn7AS6T0To7MX17ioujG2-Xy1_lkFvSMuF25lRaN9OrUvXlOhBhS_V5jPBYNE2b9NzNL1RyCbdGD71NzV6L7JYNsn4q5-oJo3tr2TtGqTXDZwuKw",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7KIvGTgqvH4sWB9sbclDm3_TSUfFbZ6rIAQpejA9_B75jLX_pfr8VFic1CzOm-m-HZWZJKkXebrl_4sv-_c-zDKlC1y-n866t17hxZWdEpZ7HeoUAbp-miatHqMld6uqq7-eyyedn7AS6T0To7MX17ioujG2-Xy1_lkFvSMuF25lRaN9OrUvXlOhBhS_V5jPBYNE2b9NzNL1RyCbdGD71NzV6L7JYNsn4q5-oJo3tr2TtGqTXDZwuKw",
      idType: "single",
      idLabel1: "Player ID (UID)",
      idPlaceholder1: "Contoh: 512398712",
      denominations: [
        { id: "pubg-60", name: "60 UC", basePrice: 16000, price: 14500, bonus: "Instan" },
        { id: "pubg-325", name: "325 UC", basePrice: 80000, price: 72000, bonus: "+25 Bonus" },
        { id: "pubg-660", name: "660 UC (Royale Pass)", basePrice: 160000, price: 142000, bonus: "Diskon 30%", isPopular: true },
        { id: "pubg-1800", name: "1800 UC", basePrice: 420000, price: 375000, bonus: "+300 Bonus" }
      ]
    },
    genshin: {
      id: "genshin",
      name: "Genshin Impact",
      publisher: "HoYoverse",
      category: "mobile",
      isPopular: true,
      badge: "VIA UID",
      badgeClass: "bg-secondary text-on-secondary",
      processTime: "Proses 1 Detik",
      bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBACm5hi1fX8r_IJQjG49p6ERP1TFSpPpXiAMIPj3OZJFLHPd9W05PK5ByE9BRaL3RcgrHyVTjEx8iDavfeJj5GUQkOrKmeSBf3AbQLqreWfr5F9NhnabtPRPhhbzkXM1uCDFrifmjhOiQmXdt426ykJtx6VgMi9Fx5oFkGJaWVEWFAUZlSC7GXK7sX-FGobXrBdG8sG2u6qqbO6pxp7llCVaYm-l7EUTeYjWQ0Mia609PN0FYrMCa2IA",
      iconImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBytWXnB1G6Nwk9Sxt0tFRUJ7BgUJjfyzV9OoXwoMrclYfAVS7XsbS4F72C57mtHi6f2W5tjC5VyAhlhsht8AdHxeoTfqJIBkEXd1GgL0x5B7SYJP7UuuaFI2eFMwhe-EYRhSBpfVtiS5kBEKH55xKrI0Vs-0Ye2zN_YCuKjvr7GxMESJpDkYtBOH4MXRCsauBbStjf-hzp66CsVaRZ5PPOobNQgtDd22Ehr4AKfzsFtnFm2WL_z7JrYw",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBytWXnB1G6Nwk9Sxt0tFRUJ7BgUJjfyzV9OoXwoMrclYfAVS7XsbS4F72C57mtHi6f2W5tjC5VyAhlhsht8AdHxeoTfqJIBkEXd1GgL0x5B7SYJP7UuuaFI2eFMwhe-EYRhSBpfVtiS5kBEKH55xKrI0Vs-0Ye2zN_YCuKjvr7GxMESJpDkYtBOH4MXRCsauBbStjf-hzp66CsVaRZ5PPOobNQgtDd22Ehr4AKfzsFtnFm2WL_z7JrYw",
      idType: "serverSelect",
      idLabel1: "User ID (UID)",
      idPlaceholder1: "Contoh: 812345678",
      servers: ["Asia", "America", "Europe", "TW/HK/MO"],
      denominations: [
        { id: "gi-welkin", name: "Blessing of Welkin Moon", basePrice: 90000, price: 79000, bonus: "30 Hari", isPopular: true },
        { id: "gi-60", name: "60 Genesis Crystal", basePrice: 18000, price: 15500, bonus: "+60 First Topup" },
        { id: "gi-330", name: "300 + 30 Genesis", basePrice: 80000, price: 56000, bonus: "FLASH 30%", isFlash: true },
        { id: "gi-1090", name: "980 + 110 Genesis", basePrice: 260000, price: 235000, bonus: "+110 Bonus" },
        { id: "gi-2240", name: "1980 + 260 Genesis", basePrice: 510000, price: 469000, bonus: "+260 Bonus" }
      ]
    },
    valorant: {
      id: "valorant",
      name: "Valorant Points",
      publisher: "Riot Games",
      category: "pc",
      isPopular: true,
      badge: "RIOT ID",
      badgeClass: "bg-error text-on-error",
      processTime: "Proses 1 Detik",
      bannerImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa47Xl5A_hJqHuhB_Sp7L5Dvc_MGSvq9ToMZn80oiGQdEDWCzjAXTPz6C1p-YE_Y1kjdFOBqrYHHwUsreLUr3HQucY1z1hDlhAeJ6juuJ-7kyuGwIO_sLmgyUKQ_773Jp9VsHiZDbJvAv5nUXwRWfEX0jIREAOLp05Zay0o98safaJroJX1LqTt9TbrKDb2XSQgYmKd40uEOBtoTVdJKqHWia7psV2Y_QJJ9ChyRBXR4B7XQwrlao7bw",
      iconImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa47Xl5A_hJqHuhB_Sp7L5Dvc_MGSvq9ToMZn80oiGQdEDWCzjAXTPz6C1p-YE_Y1kjdFOBqrYHHwUsreLUr3HQucY1z1hDlhAeJ6juuJ-7kyuGwIO_sLmgyUKQ_773Jp9VsHiZDbJvAv5nUXwRWfEX0jIREAOLp05Zay0o98safaJroJX1LqTt9TbrKDb2XSQgYmKd40uEOBtoTVdJKqHWia7psV2Y_QJJ9ChyRBXR4B7XQwrlao7bw",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa47Xl5A_hJqHuhB_Sp7L5Dvc_MGSvq9ToMZn80oiGQdEDWCzjAXTPz6C1p-YE_Y1kjdFOBqrYHHwUsreLUr3HQucY1z1hDlhAeJ6juuJ-7kyuGwIO_sLmgyUKQ_773Jp9VsHiZDbJvAv5nUXwRWfEX0jIREAOLp05Zay0o98safaJroJX1LqTt9TbrKDb2XSQgYmKd40uEOBtoTVdJKqHWia7psV2Y_QJJ9ChyRBXR4B7XQwrlao7bw",
      idType: "single",
      idLabel1: "Riot ID",
      idPlaceholder1: "Contoh: Player#ID1",
      denominations: [
        { id: "val-475", name: "475 Points (VP)", basePrice: 60000, price: 53000, bonus: "Riot ID" },
        { id: "val-1125", name: "1125 Points (VP)", basePrice: 150000, price: 112500, bonus: "FLASH 25%", isFlash: true, isPopular: true },
        { id: "val-1950", name: "1950 Points (VP)", basePrice: 250000, price: 220000, bonus: "+150 Bonus" },
        { id: "val-3650", name: "3650 Points (VP)", basePrice: 450000, price: 399000, bonus: "+300 Bonus" }
      ]
    }
  },

  paymentMethods: [
    {
      group: "Instant QRIS",
      items: [
        { id: "qris", name: "QRIS Real-Time (Semua E-Wallet & Mobile Banking)", fee: 0, tag: "Bebas Biaya Admin", icon: "qr_code_scanner", popular: true }
      ]
    },
    {
      group: "E-Wallet Indonesia",
      items: [
        { id: "gopay", name: "GoPay", fee: 800, tag: "Instan", icon: "account_balance_wallet" },
        { id: "dana", name: "DANA", fee: 800, tag: "Instan", icon: "account_balance_wallet" },
        { id: "ovo", name: "OVO", fee: 800, tag: "Instan", icon: "account_balance_wallet" },
        { id: "shopeepay", name: "ShopeePay", fee: 800, tag: "Cashback Koin", icon: "account_balance_wallet" }
      ]
    },
    {
      group: "Virtual Account (Bank Transfer)",
      items: [
        { id: "bca", name: "BCA Virtual Account", fee: 1500, tag: "Verifikasi Otomatis", icon: "account_balance" },
        { id: "mandiri", name: "Mandiri Virtual Account", fee: 1500, tag: "Verifikasi Otomatis", icon: "account_balance" },
        { id: "bri", name: "BRI Virtual Account (BRIVA)", fee: 1500, tag: "Verifikasi Otomatis", icon: "account_balance" },
        { id: "bni", name: "BNI Virtual Account", fee: 1500, tag: "Verifikasi Otomatis", icon: "account_balance" }
      ]
    },
    {
      group: "Convenience Store",
      items: [
        { id: "alfamart", name: "Alfamart / Alfamidi", fee: 2500, tag: "Kasir Gerai", icon: "store" },
        { id: "indomaret", name: "Indomaret", fee: 2500, tag: "Kasir Gerai", icon: "store" }
      ]
    }
  ],

  sampleOrders: [
    {
      invoiceId: "TPK-20261012-9982",
      phone: "081234567890",
      gameName: "Mobile Legends: Bang Bang",
      gameId: "mlbb",
      itemName: "706 + 68 Diamonds (Flash Deal)",
      userId: "184920412",
      zoneId: "2195",
      nickname: "SkyRider_ID",
      paymentMethod: "QRIS Real-Time",
      amount: 135000,
      adminFee: 0,
      discount: 0,
      totalPayment: 135000,
      status: "COMPLETED", // PENDING, PROCESSING, COMPLETED
      referenceCode: "TRX-MOONTON-883921",
      createdAt: "12 Okt 2026, 14:15:20 WIB"
    },
    {
      invoiceId: "TPK-20261011-8841",
      phone: "085812345678",
      gameName: "Garena Free Fire",
      gameId: "ff",
      itemName: "720 Diamonds",
      userId: "827461947",
      zoneId: "",
      nickname: "Dimas_Gamer99",
      paymentMethod: "GoPay",
      amount: 92000,
      adminFee: 800,
      discount: 5000,
      totalPayment: 87800,
      status: "COMPLETED",
      referenceCode: "TRX-GARENA-449102",
      createdAt: "11 Okt 2026, 19:30:10 WIB"
    }
  ]
};

// LocalStorage Storage Helpers
const OrderStorage = {
  STORAGE_KEY: "topupku_orders_history",

  getAllOrders() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const userOrders = data ? JSON.parse(data) : [];
      return [...userOrders, ...TOPUPKU_DATA.sampleOrders];
    } catch (e) {
      return TOPUPKU_DATA.sampleOrders;
    }
  },

  getOrder(invoiceId) {
    if (!invoiceId) return null;
    const cleanId = invoiceId.trim().toUpperCase();
    const orders = this.getAllOrders();
    return orders.find(o => o.invoiceId.toUpperCase() === cleanId) || null;
  },

  saveOrder(order) {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      const orders = data ? JSON.parse(data) : [];
      orders.unshift(order);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error("Gagal menyimpan pesanan ke localStorage", e);
    }
  },

  updateOrderStatus(invoiceId, newStatus) {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      let orders = data ? JSON.parse(data) : [];
      const idx = orders.findIndex(o => o.invoiceId === invoiceId);
      if (idx !== -1) {
        orders[idx].status = newStatus;
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(orders));
      }
    } catch (e) {
      console.error(e);
    }
  }
};
