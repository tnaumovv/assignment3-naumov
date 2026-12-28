// JavaScript | Books API | Node.js 22+ | Express 5
const pool = require('../db');

function validate(body) {
  const errors = [];
  if (!Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) {
    errors.push('rating must be an integer from 1 to 5');
  }
  if (body.comment !== undefined && typeof body.comment !== 'string') {
    errors.push('comment must be a string');
  }
  return { fields: { rating: body.rating, comment: body.comment }, errors };
}

async function list(id) {
  const result = await pool.query(
    'SELECT id, rating, comment, created_at AS "createdAt" FROM reviews WHERE book_id = $1 ORDER BY created_at, id',
    [id]
  );
  return result.rows;
}

async function create(id, fields) {
  const result = await pool.query(
    `INSERT INTO reviews (book_id, rating, comment)
     SELECT id, $2, $3 FROM books WHERE id = $1
     RETURNING id, rating, comment, created_at AS "createdAt"`,
    [id, fields.rating, fields.comment]
  );
  return result.rows[0];
}

async function remove(id, review_id) {
  const result = await pool.query(
    'DELETE FROM reviews WHERE book_id = $1 AND id = $2', [id, review_id]
  );
  return result.rowCount > 0;
}

module.exports = { validate, list, create, remove };
