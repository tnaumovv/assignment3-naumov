// JavaScript | Books API | Node.js 22+ | Express 5
const pool = require('../db');

function to_book(row) {
  if (!row) return null;
  const book = {
    id: row.id,
    title: row.title,
    author: row.author,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
  if (row.year !== null) book.year = row.year;
  if (row.is_read !== null) book.isRead = row.is_read;
  return book;
}

async function list(author) {
  const result = await pool.query(
    'SELECT * FROM books WHERE $1::text IS NULL OR lower(author) = lower($1) ORDER BY created_at, title',
    [author]
  );
  return result.rows.map(to_book);
}

async function find(id) {
  const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);
  return to_book(result.rows[0]);
}

async function create(fields) {
  const result = await pool.query(
    'INSERT INTO books (title, author, year, is_read) VALUES ($1, $2, $3, $4) RETURNING *',
    [fields.title, fields.author, fields.year, fields.isRead]
  );
  return to_book(result.rows[0]);
}

async function update(id, fields, partial) {
  // PATCH keeps omitted values. PUT clears missing optional fields.
  const result = await pool.query(
    `UPDATE books SET
       title = COALESCE($2, title),
       author = COALESCE($3, author),
       year = CASE WHEN $6 THEN COALESCE($4, year) ELSE $4 END,
       is_read = CASE WHEN $6 THEN COALESCE($5, is_read) ELSE $5 END,
       updated_at = now()
     WHERE id = $1 RETURNING *`,
    [id, fields.title, fields.author, fields.year, fields.isRead, partial]
  );
  return to_book(result.rows[0]);
}

async function remove(id) {
  const result = await pool.query('DELETE FROM books WHERE id = $1', [id]);
  return result.rowCount > 0;
}

function validate(body, partial) {
  const fields = {};
  const errors = [];

  for (const key of ['title', 'author']) {
    if (!Object.hasOwn(body, key)) {
      if (!partial) errors.push(key + ' is required');
    } else if (typeof body[key] !== 'string' || !body[key].trim()) {
      errors.push(key + ' must be a non-empty string');
    } else {
      fields[key] = body[key].trim();
    }
  }

  if (Object.hasOwn(body, 'year')) {
    const currentYear = new Date().getFullYear();
    if (!Number.isInteger(body.year) || body.year < 1450 || body.year > currentYear) {
      errors.push('year must be an integer between 1450 and ' + currentYear);
    } else {
      fields.year = body.year;
    }
  }

  if (Object.hasOwn(body, 'isRead')) {
    if (typeof body.isRead !== 'boolean') {
      errors.push('isRead must be a boolean');
    } else {
      fields.isRead = body.isRead;
    }
  }

  return { fields, errors };
}

module.exports = { list, find, create, update, remove, validate };
