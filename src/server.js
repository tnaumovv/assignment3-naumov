// JavaScript | Books API | Node.js 22+ | Express 5
const app = require('./app');

const port = Number(process.env.PORT || 3000);

const server = app.listen(port, error => {
  if (error) {
    console.error(error.message);
    process.exitCode = 1;
    return;
  }

  console.log(`Server running on http://localhost:${server.address().port}`);
});
