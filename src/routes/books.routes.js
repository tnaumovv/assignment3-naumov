// JavaScript | Books API | Node.js 22+ | Express 5
const express = require('express');
const controller = require('../controllers/books.controller');
const books = require('../models/books.model');
const allowMethods = require('../middleware/allowMethods');
const validate = require('../middleware/validate');

const router = express.Router();
router.param('id', require('../middleware/checkId'));

router.route('/')
  .all(allowMethods('GET', 'POST'))
  .get(controller.list)
  .post(validate(books.validate), controller.create);

router.route('/:id')
  .all(allowMethods('GET', 'PUT', 'PATCH', 'DELETE'))
  .get(controller.find)
  .put(validate(books.validate), controller.update)
  .patch(validate(books.validate, true), controller.update)
  .delete(controller.remove);

router.use('/:id/reviews', require('./reviews.routes'));

router.route('/:id/details')
  .all(allowMethods('GET'))
  .get(controller.details);

module.exports = router;
