// api/check-order.js (Vercel Serverless Function)
const { createClient } = require('@supabase/supabase-js');

function getSupabase() {
  const url = process.env.SUPABASE_URL || 'https://placeholder.supabase.co';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || 'dummy_service_role_key';
  return createClient(url, key);
}

module.exports = async (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { invoice, whatsapp } = req.query;

  if (!invoice && !whatsapp) {
    return res.status(400).json({ success: false, message: 'Masukkan nomor invoice atau nomor WhatsApp' });
  }

  try {
    const supabase = getSupabase();
    let query = supabase.from('orders').select('*');

    if (invoice) {
      query = query.eq('invoice_number', invoice.trim().toUpperCase());
    } else if (whatsapp) {
      query = query.eq('whatsapp', whatsapp.trim()).order('created_at', { ascending: false }).limit(5);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Supabase Query Error:', error);
      return res.status(500).json({ success: false, message: 'Gagal mengambil data dari database' });
    }

    if (!data || data.length === 0) {
      return res.status(404).json({ success: false, message: 'Pesanan tidak ditemukan' });
    }

    return res.status(200).json({
      success: true,
      data: invoice ? data[0] : data
    });

  } catch (err) {
    console.error('Check Order Error:', err);
    return res.status(500).json({ success: false, message: 'Terjadi kesalahan sistem' });
  }
};
