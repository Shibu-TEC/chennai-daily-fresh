require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.LOCAL_PG_URL || process.env.NEON_PG_URL, ssl: { rejectUnauthorized: false } });
Promise.all([
  pool.query("SELECT column_name FROM information_schema.columns WHERE table_name = 'promo_codes' ORDER BY ordinal_position"),
  pool.query("SELECT column_name FROM information_schema.columns WHERE table_name = 'orders' ORDER BY ordinal_position"),
]).then(([pc, ord]) => {
  console.log('promo_codes columns:', pc.rows.map(x => x.column_name).join(', '));
  console.log('orders columns:', ord.rows.map(x => x.column_name).join(', '));
  pool.end();
}).catch(e => { console.error(e.message); pool.end(); });
