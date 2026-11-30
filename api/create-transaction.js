// api/create-transaction.js (Vercel Serverless Function)
const { createClient } = require('@supabase/supabase-js');
const midtransClient = require('midtrans-client');

function getSupabase() {
  const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy_service_role_key';
  return createClient(url, key);
}

function getSnap() {
  return new midtransClient.Snap({
    isProduction: process.env.MIDTRANS_IS_PRODUCTION !== 'false',
    serverKey: process.env.MIDTRANS_SERVER_KEY || 'dummy_server_key',
    clientKey: process.env.MIDTRANS_CLIENT_KEY || 'dummy_client_key'
  });
}

module.exports = async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  }

  try {
    const supabase = getSupabase();
    const snap = getSnap();

    const {
      userIdGame,
      zoneIdGame,
      nickname,
      gameCode,
      gameName,
      buyerSkuCode,
      itemName,
      price,
      adminFee,
      totalAmount,
      whatsapp,
      paymentMethod
    } = req.body;

    if (!userIdGame || !gameCode || !totalAmount || !whatsapp) {
      return res.status(400).json({ success: false, message: 'Parameter transaksi belum lengkap' });
    }

    // 1. Generate Nomor Invoice Unik
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const invoiceNumber = `TPK-${dateStr}-${randomSuffix}`;

    // 2. Simpan Draft Pesanan ke Supabase
    try {
      await supabase
        .from('orders')
        .insert([
          {
            invoice_number: invoiceNumber,
            user_id_game: String(userIdGame),
            zone_id_game: zoneIdGame ? String(zoneIdGame) : null,
            nickname: nickname || 'Player',
            game_code: gameCode,
            game_name: gameName || 'Game Online',
            buyer_sku_code: buyerSkuCode || 'DEFAULT_SKU',
            item_name: itemName || 'Diamond Game',
            price: Number(price),
            admin_fee: Number(adminFee || 0),
            total_amount: Number(totalAmount),
            whatsapp: String(whatsapp),
            payment_method: paymentMethod || 'qris',
            payment_status: 'pending',
            delivery_status: 'pending'
          }
        ]);
    } catch (dbErr) {
      console.warn('Supabase Insert Warning:', dbErr.message);
    }

    // 3. Buat Transaksi di Midtrans Snap
    const parameter = {
      transaction_details: {
        order_id: invoiceNumber,
        gross_amount: Math.round(Number(totalAmount))
      },
      customer_details: {
        first_name: nickname || 'Player Topupku',
        phone: whatsapp
      },
      item_details: [
        {
          id: buyerSkuCode || 'ITEM-1',
          price: Math.round(Number(price)),
          quantity: 1,
          name: `${gameName || 'Game'} - ${itemName}`.slice(0, 50)
        },
        ...(adminFee > 0 ? [{
          id: 'FEE-ADMIN',
          price: Math.round(Number(adminFee)),
          quantity: 1,
          name: 'Biaya Layanan & Admin'
        }] : [])
      ]
    };

    const midtransTransaction = await snap.createTransaction(parameter);

    // 4. Update order dengan token snap jika berhasil
    try {
      await supabase
        .from('orders')
        .update({
          midtrans_snap_token: midtransTransaction.token
        })
        .eq('invoice_number', invoiceNumber);
    } catch (e) {
      // ignore
    }

    return res.status(200).json({
      success: true,
      message: 'Transaksi berhasil dibuat',
      invoiceNumber: invoiceNumber,
      snapToken: midtransTransaction.token,
      redirectUrl: midtransTransaction.redirect_url
    });

  } catch (err) {
    console.error('Create Transaction Error:', err);
    return res.status(500).json({
      success: false,
      message: err.message || 'Terjadi kesalahan sistem saat membuat transaksi'
    });
  }
};
