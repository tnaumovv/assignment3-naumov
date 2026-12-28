// JavaScript | Books API | Node.js 22+ | Express 5
module.exports = function validate(checkFields, partial = false) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        error: {
          status: 400,
          message: 'Validation failed',
          details: ['Request body must be a JSON object']
        }
      });
    }

    const { fields, errors } = checkFields(body, partial);
    if (errors.length) {
      return res.status(400).json({
        error: { status: 400, message: 'Validation failed', details: errors }
      });
    }

    res.locals.fields = fields;
    next();
  };
};
