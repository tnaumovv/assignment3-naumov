// JavaScript | Books API | Node.js 22+ | Express 5
module.exports = function allowMethods(...methods) {
  return (req, res, next) => {
    if (methods.includes(req.method)) return next();

    return res.set('Allow', methods.join(', ')).status(405).json({
      error: { status: 405, message: 'Method not allowed' }
    });
  };
};
