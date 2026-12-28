// JavaScript | Books API | Node.js 22+ | Express 5
const express = require('express');
const controller = require('../controllers/reviews.controller');
const reviews = require('../models/reviews.model');
const allowMethods = require('../middleware/allowMethods');
const validate = require('../middleware/validate');

const router = express.Router({ mergeParams: true });
router.param('reviewId', require('../middleware/checkId'));

router.route('/')
  .all(allowMethods('GET', 'POST'))
  .get(controller.list)
  .post(validate(reviews.validate), controller.create);

router.route('/:reviewId')
  .all(allowMethods('DELETE'))
  .delete(controller.remove);

module.exports = router;
