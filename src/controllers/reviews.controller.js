// JavaScript | Books API | Node.js 22+ | Express 5
const books = require('../models/books.model');
const reviews = require('../models/reviews.model');

function missing(res) {
  return res.status(404).json({ error: { status: 404, message: 'Record not found' } });
}

async function list(req, res) {
  const book = await books.find(req.params.id);
  if (!book) return missing(res);
  const data = await reviews.list(book.id);
  res.json({ count: data.length, data });
}

async function create(req, res) {
  const review = await reviews.create(req.params.id, res.locals.fields);
  if (!review) return missing(res);
  res.status(201).json({ data: review });
}

async function remove(req, res) {
  const deleted = await reviews.remove(req.params.id, req.params.reviewId);
  if (!deleted) return missing(res);
  res.status(204).end();
}

module.exports = { list, create, remove };
