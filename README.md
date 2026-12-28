# Books API · Assignment 3

Timur Naumov · SE-2537 · Last digit of student ID 1 · Variant 1 (Books and reviews)

## Setup

Use Node.js 22 or 24 LTS, npm and a running PostgreSQL 14+ server. Run these commands from the project directory with a PostgreSQL role that can create databases.

```sh
createdb books_a3
psql -v ON_ERROR_STOP=1 -d books_a3 -f db/schema.sql
psql -v ON_ERROR_STOP=1 -d books_a3 -f db/seed.sql
cp .env.example .env
```

Edit DATABASE_URL in .env to use the same role, host, port and database as psql. If your server requires a password, use the format `postgresql://USER:PASSWORD@localhost:5432/books_a3`. Keep .env local. Run the seed script only once on a new database.

```sh
npm install
npm start
```

Open http://localhost:3000/ to see the API information.

## Database

![Books and reviews with keys and column types](docs/er-diagram.png)

The seed creates five books with two reviews each. PostgreSQL deletes a book's reviews automatically when the book is deleted.

## Endpoints

| Method | Path | Success |
| --- | --- | --- |
| GET | / | 200 API information |
| GET | /api/books | 200 list and count |
| GET | /api/books?author=George%20Orwell | 200 exact author match ignoring case |
| POST | /api/books | 201 created book and Location header |
| GET | /api/books/:id | 200 book with reviews |
| PUT | /api/books/:id | 200 replaced book |
| PATCH | /api/books/:id | 200 edited book |
| DELETE | /api/books/:id | 204 empty body |
| GET | /api/books/:id/reviews | 200 reviews and count |
| POST | /api/books/:id/reviews | 201 created review |
| DELETE | /api/books/:id/reviews/:reviewId | 204 empty body |
| GET | /api/books/:id/details | 200 Open Library details |

POST and PUT require non-empty title and author strings. The optional year is an integer from 1450 through the current year. The optional isRead flag is a boolean. PUT removes omitted optional fields. PATCH keeps them.

```json
{"title":"1984","author":"George Orwell","year":1949,"isRead":true}
```

A review needs an integer rating from 1 to 5. The comment is optional.

```json
{"rating":5,"comment":"I liked the ending."}
```

Invalid JSON and validation errors return 400. Missing records, malformed UUIDs, a review under the wrong book and unknown paths return 404. Unsupported methods return 405 with an Allow header. Database failures return a generic 500.

## Open Library

The service calls [Open Library Search](https://openlibrary.org/search.json?title=1984&author=George+Orwell&limit=1) with the stored title, author and limit=1. It reads the first result and returns firstPublishYear, editionCount and coverUrl inside data. Missing fields are null. The cover URL uses the medium image for the returned cover ID.

A missing local book or an empty search returns 404. A network failure, an invalid response or an unsuccessful upstream status returns 502. The service cancels the request after five seconds and returns 504.

## Changes since Assignment 2

- src/db.js creates one connection pool. db/schema.sql and db/seed.sql define and populate the tables.
- src/models/books.model.js replaces file reads and writes with parameterized queries. It filters by author in SQL and maps database columns to camelCase. The method names and return values stayed compatible, so the book controller still calls the same methods.
- src/middleware/checkId.js checks UUIDs before queries. The reviews router, controller and model handle nested requests. The book controller also loads reviews for a single book.
- src/services/openLibrary.service.js handles the external request. The controller chooses the HTTP response.

## Collection run

Import postman/assignment3.postman_collection.json into Postman and run the entire collection in order. The collection uses http://localhost:3000 and saves bookId and reviewId automatically. It deletes the test book at the end. The details request requires internet access.

To run the same collection from the terminal, use `npx newman run postman/assignment3.postman_collection.json`.

![Postman Collection Runner showing 23 passed tests and zero failures](docs/postman-runner.png)
