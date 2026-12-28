// JavaScript | Books API | Node.js 22+ | Express 5
module.exports = function notFound(req, res) {
  res.status(404).json({ error: { status: 404, message: 'Route not found' } });
};
