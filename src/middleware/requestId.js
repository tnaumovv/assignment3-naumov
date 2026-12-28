// JavaScript | Books API | Node.js 22+ | Express 5
const { randomUUID } = require('node:crypto');

module.exports = function requestId(req, res, next) {
  req.id = randomUUID();
  res.set('X-Request-Id', req.id);
  next();
};
