// api/midtrans-webhook.js (Vercel Serverless Webhook Handler)
const { createClient } = require('@supabase/supabase-js');
const crypto = require('crypto');
const axios = require('axios');

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  try {
    const notification = req.body;
    console.log('Received Midtrans Webhook:', JSON.stringify(notification));

    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      fraud_status,
      payment_type,
      transaction_id
    } = notification;

    // 1. Verifikasi Signature Key Midtrans (Keamanan SHA512)
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const expectedSignature = crypto
      .createHash('sha512')
      .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
      .digest('hex');

    if (signature_key !== expectedSignature) {
      console.error('Invalid Midtrans Signature!');
      return res.status(403).json({ message: 'Invalid Signature' });
    }

    // 2. Ambil data pesanan dari Supabase
    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .select('*')
      .eq('invoice_number', order_id)
      .single();

    if (orderErr || !order) {
      console.error('Order not found in database:', order_id);
      return res.status(404).json({ message: 'Order Not Found' });
    }

    let paymentStatus = order.payment_status;
    let deliveryStatus = order.delivery_status;
    let isPaid = false;

    // 3. Cek Status Pembayaran Midtrans
    if (transaction_status === 'capture') {
      if (fraud_status === 'accept') {
        paymentStatus = 'paid';
        isPaid = true;
      }
    } else if (transaction_status === 'settlement') {
      paymentStatus = 'paid';
      isPaid = true;
    } else if (['cancel', 'deny', 'expire'].includes(transaction_status)) {
      paymentStatus = 'failed';
      deliveryStatus = 'failed';
    } else if (transaction_status === 'pending') {
      paymentStatus = 'pending';
    }

    // 4. Update data pembayaran di Supabase
    await supabase
      .from('orders')
      .update({
        payment_status: paymentStatus,
        payment_method: payment_type || order.payment_method,
        midtrans_transaction_id: transaction_id,
        payment_time: isPaid ? new Date().toISOString() : null,
        updated_at: new Date().toISOString()
      })
      .eq('invoice_number', order_id);

    // 5. JIKA SUDAH LUNAS & BELUM DIPROSES -> TEMBAK API DIGIFLAZZ OTOMATIS!
    if (isPaid && order.delivery_status === 'pending') {
      console.log(`Pembayaran lunas untuk ${order_id}. Memulai top-up ke Digiflazz...`);

      // Update status menjadi processing
      await supabase
        .from('orders')
        .update({ delivery_status: 'processing' })
        .eq('invoice_number', order_id);

      const username = process.env.DIGIFLAZZ_USERNAME;
      const apiKey = process.env.DIGIFLAZZ_API_KEY;
      const isProduction = process.env.DIGIFLAZZ_IS_PRODUCTION === 'true';

      if (username && apiKey) {
        // MD5 Signature Digiflazz: md5(username + apiKey + ref_id)
        const digiSign = crypto
          .createHash('md5')
          .update(`${username}${apiKey}${order_id}`)
          .digest('hex');

        // Customer number: Jika ada zone ID (seperti MLBB: 123456782026), gabungkan ID + Zone
        const customerNo = order.zone_id_game 
          ? `${order.user_id_game}${order.zone_id_game}`
          : `${order.user_id_game}`;

        const digiPayload = {
          username: username,
          buyer_sku_code: order.buyer_sku_code,
          customer_no: customerNo,
          ref_id: order_id,
          sign: digiSign,
          testing: !isProduction
        };

        try {
          const digiRes = await axios.post('https://api.digiflazz.com/v1/transaction', digiPayload, {
            headers: { 'Content-Type': 'application/json' },
            timeout: 30000
          });

          const digiData = digiRes.data.data;
          console.log('Digiflazz Response:', JSON.stringify(digiData));

          let finalDeliveryStatus = 'processing';
          if (digiData.status === 'Sukses') {
            finalDeliveryStatus = 'success';
          } else if (digiData.status === 'Gagal') {
            finalDeliveryStatus = 'failed';
          }

          // Simpan Serial Number (SN) dan status balikan Digiflazz
          await supabase
            .from('orders')
            .update({
              delivery_status: finalDeliveryStatus,
              serial_number: digiData.sn || null,
              delivery_message: digiData.message || null,
              updated_at: new Date().toISOString()
            })
            .eq('invoice_number', order_id);

        } catch (digiErr) {
          console.error('Digiflazz API Error:', digiErr.response ? digiErr.response.data : digiErr.message);
          await supabase
            .from('orders')
            .update({
              delivery_message: 'Koneksi ke provider game sedang diproses ulang',
              updated_at: new Date().toISOString()
            })
            .eq('invoice_number', order_id);
        }
      }
    }

    return res.status(200).json({ status: 'OK' });

  } catch (error) {
    console.error('Webhook Error:', error);
    return res.status(500).json({ status: 'Error', message: error.message });
  }
};
