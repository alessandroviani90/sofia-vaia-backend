
import 'dotenv/config';
import pg from 'pg';

const { Pool } = pg;

async function main() {
  console.log('================================');
  console.log('       VAIA DATA ENGINE');
  console.log('================================');

  if (!process.env.DATABASE_URL) {
    console.error('DATABASE_URL non configurato.');
    console.error('Il collegamento a Neon deve ancora essere impostato.');
    process.exitCode = 1;
    return;
  }

  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false }
  });

  try {
    const result = await pool.query(`
      SELECT
        (SELECT COUNT(*) FROM dealers) AS concessionari,
        (SELECT COUNT(*) FROM vehicles) AS veicoli,
        (SELECT COUNT(*) FROM listings) AS annunci
    `);

    console.log('Collegamento a Neon riuscito!');
    console.table(result.rows);

  } catch (error) {
    console.error('Errore di collegamento:', error.message);
    process.exitCode = 1;

  } finally {
    await pool.end();
  }
}

main();
