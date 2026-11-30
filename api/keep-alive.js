// Serverless endpoint llamado automáticamente por Vercel Cron cada 3 días
// para mantener activo el proyecto de Supabase y evitar que se pause por inactividad.
import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  const supabaseUrl = process.env.VITE_SUPABASE_URL;
  const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(200).json({
      ok: true,
      message: 'Keep-alive ejecutado (Variables de Supabase pendientes por configurar en Vercel).'
    });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { count, error } = await supabase
      .from('products')
      .select('id', { count: 'exact', head: true });

    if (error) throw error;

    return res.status(200).json({
      ok: true,
      message: 'Supabase activo y despierto 💖',
      productsCount: count,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: error.message
    });
  }
}
