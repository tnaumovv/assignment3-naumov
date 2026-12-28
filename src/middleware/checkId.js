// JavaScript | Books API | Node.js 22+ | Express 5
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

module.exports = function check_id(req, res, next, value) {
  if (uuid.test(value)) return next();
  res.status(404).json({ error: { status: 404, message: 'Record not found' } });
};
