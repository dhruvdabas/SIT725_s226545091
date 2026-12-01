# 5.1P – Using MVC Strategy (Books Catalog)

SIT725 Applied Software Engineering, Task 5.1P.

A minimal, **read-only** "Books" catalog built with the same MVC layout as the Week 5 practical: an Express API split into **routes → controllers → services**, and a vanilla HTML/CSS/JS client in `/public` that loads the data with `fetch`.

Only **Node.js + Express** are used on the server, and only **vanilla HTML/CSS/JS** in `/public` (no React, Vue, Bootstrap, Tailwind or other libraries).

## MVC layers

| Layer | File | Job |
|---|---|---|
| Model (data + data access) | `services/books.service.js` | In-memory `books` array (the 5 books from the task sheet) and `getAllBooks()` / `getBookById(id)` |
| Controller | `controllers/books.controller.js` | Reads the request, calls the service, sends the JSON response (`404` if the id does not exist) |
| Routes (no logic) | `routes/books.routes.js` | `GET /` → `getAllBooks`, `GET /:id` → `getBookById` |
| View | `public/index.html` | On load, `fetch("/api/books")` and render a list of title and author. Clicking a book calls `fetch("/api/books/:id")` and shows its details |
| App entry | `server.js` | Serves `/public` and mounts the router at `/api/books` |

Request flow: **browser → `server.js` → `routes/books.routes.js` → `controllers/books.controller.js` → `services/books.service.js` → JSON back to the browser.**

## Book fields

`id` (string), `title` (string), `author` (string), `year` (number), `genre` (string), `summary` (string)

## REST API (read-only)

| Method | URL | Response |
|---|---|---|
| GET | `/api/books` | `200` `{ statusCode: 200, data: [ ...books ], message: "Success" }` |
| GET | `/api/books/:id` | `200` `{ statusCode: 200, data: book, message: "Success" }`, or `404` `{ statusCode: 404, message: "Book not found" }` |

## Folder structure

```
5.1P/
├── server.js
├── package.json
├── routes/
│   └── books.routes.js
├── controllers/
│   └── books.controller.js
├── services/
│   └── books.service.js
├── public/
│   ├── index.html
│   └── css/styles.css
└── screenshots/
```

## How to run

```bash
cd 5.1P
npm install
npm start
```

On Windows PowerShell, if `npm` is blocked by the execution policy, use `npm.cmd install` and `npm.cmd start`.

The terminal shows `App listening to: 3000`. Open:

- <http://localhost:3000> – the client
- <http://localhost:3000/api/books> – all books (JSON)
- <http://localhost:3000/api/books/b1> – one book (JSON)

## Screenshots

| File | Shows |
|---|---|
| `01-books-list.png` | Client after load: 5 books (title and author) from `GET /api/books` |
| `02-book-details-b1.png` | Clicking *The Three-Body Problem* loads `GET /api/books/b1` |
| `03-book-details-b5.png` | Clicking *Small Gods* loads `GET /api/books/b5` |
| `04-api-books-json.png` | JSON from `GET /api/books` |
| `05-api-book-by-id-json.png` | JSON from `GET /api/books/b2` |
| `06-api-book-not-found.png` | `GET /api/books/b99` returns `404 Book not found` |
| `07-github-5.1P-folder.png` | The 5.1P folder on GitHub after the push |
