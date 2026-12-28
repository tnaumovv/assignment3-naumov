// JavaScript | Books API | Node.js 22+ | Express 5
module.exports = function logger(req, res, next) {
  const start = Date.now();

  res.on('finish', () => {
    const time = new Date().toISOString();
    const id = req.id.slice(0, 8);
    const duration = Date.now() - start;
    console.log(`[${time}] ${id} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
};
