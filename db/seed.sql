-- SQL | Books API | PostgreSQL 14+
BEGIN;
INSERT INTO books (title, author, year, is_read) VALUES
  ('1984', 'George Orwell', 1949, true),
  ('Animal Farm', 'George Orwell', 1945, false),
  ('Dune', 'Frank Herbert', 1965, true),
  ('The Hobbit', 'J.R.R. Tolkien', 1937, false),
  ('Emma', 'Jane Austen', 1815, true);

INSERT INTO reviews (book_id, rating, comment)
SELECT books.id, sample.rating, sample.comment
FROM books JOIN (VALUES
  ('1984', 5, 'The ending stayed with me.'),
  ('1984', 4, 'Worth reading twice.'),
  ('Animal Farm', 5, 'Short and powerful.'),
  ('Animal Farm', 4, 'I liked Boxer.'),
  ('Dune', 3, 'A slow start.'),
  ('Dune', 5, 'Loved the desert setting.'),
  ('The Hobbit', 5, 'Great adventure.'),
  ('The Hobbit', 4, 'The riddles were fun.'),
  ('Emma', 4, 'Funny dialogue.'),
  ('Emma', 3, NULL)
) AS sample(title, rating, comment) ON books.title = sample.title;
COMMIT;
