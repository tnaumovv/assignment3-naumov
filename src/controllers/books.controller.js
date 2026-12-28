// JavaScript | Books API | Node.js 22+ | Express 5
const books = require('../models/books.model');

const reviews = require('../models/reviews.model');

function info(req, res) {
  res.json({
    data: {
      fullName: 'Timur Naumov',
      group: 'SE-2537',
      variant: 1,
      resource: 'books',
      endpoints: [
        'GET /',
        'GET /api/books',
        'POST /api/books',
        'GET /api/books/:id',
        'PUT /api/books/:id',
        'PATCH /api/books/:id',
        'DELETE /api/books/:id',
        'GET /api/books/:id/reviews',
        'POST /api/books/:id/reviews',
        'DELETE /api/books/:id/reviews/:reviewId'
      ]
    }
  });
}

function recordNotFound(res) {
  return res.status(404).json({ error: { status: 404, message: 'Record not found' } });
}

async function list(req, res) {
  let author = req.query.author;
  if (Array.isArray(author)) author = author[0];

  const data = await books.list(author);
  res.json({ count: data.length, data });
}

async function find(req, res) {
  const book = await books.find(req.params.id);
  if (!book) return recordNotFound(res);

  book.reviews = await reviews.list(book.id);
  res.json({ data: book });
}

async function create(req, res) {
  const book = await books.create(res.locals.fields);
  res.set('Location', `/api/books/${book.id}`).status(201).json({ data: book });
}

async function update(req, res) {
  const book = await books.update(req.params.id, res.locals.fields, req.method === 'PATCH');
  if (!book) return recordNotFound(res);

  res.json({ data: book });
}

async function remove(req, res) {
  const book = await books.remove(req.params.id);
  if (!book) return recordNotFound(res);

  res.status(204).end();
}

module.exports = { info, list, find, create, update, remove };
