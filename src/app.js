// JavaScript | Books API | Node.js 22+ | Express 5
const express = require('express');
const booksRouter = require('./routes/books.routes');
const { info } = require('./controllers/books.controller');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const allowMethods = require('./middleware/allowMethods');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json({ strict: false }));

app.route('/').all(allowMethods('GET')).get(info);
app.use('/api/books', booksRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
