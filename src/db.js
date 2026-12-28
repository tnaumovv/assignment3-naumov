// JavaScript | Books API | Node.js 22+ | Express 5
const { Pool } = require('pg');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  connectionTimeoutMillis: 3000
});

pool.on('error', error => console.error('Idle database connection:', error.message));

module.exports = pool;
