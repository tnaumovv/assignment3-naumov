// JavaScript | Books API | Node.js 22+ | Express 5
async function details(book) {
  const query = new URLSearchParams({ title: book.title, author: book.author, limit: 1 });
  const signal = AbortSignal.timeout(5000);
  try {
    const response = await fetch('https://openlibrary.org/search.json?' + query, { signal });
    if (!response.ok) return { status: 502 };

    const result = await response.json();
    if (!Array.isArray(result.docs)) return { status: 502 };
    const match = result.docs[0];
    if (!match) return { status: 404 };

    return {
      status: 200,
      data: {
        firstPublishYear: match.first_publish_year ?? null,
        editionCount: match.edition_count ?? null,
        coverUrl: match.cover_i ? `https://covers.openlibrary.org/b/id/${match.cover_i}-M.jpg` : null
      }
    };
  } catch {
    return { status: signal.aborted ? 504 : 502 };
  }
}

module.exports = { details };
