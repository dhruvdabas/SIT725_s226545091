# 5.1P – Using MVC Strategy (Books Catalog)

SIT725 Applied Software Engineering, Task 5.1P.

A minimal, read-only Books catalog: an Express API plus a simple web page. It follows the MVC layout and the client fetch flow of the Week 5 practical (Food Menu app), with books instead of food.

## Structure

```
5.1P/
├── server.js                       serves /public, mounts the routes at /api/books
├── routes/books.routes.js          maps URLs to controller functions, no logic
├── controllers/index.js            exports the controllers
├── controllers/books.controller.js calls the service and sends the JSON response
├── services/books.service.js       in-memory books array and functions to read it
├── public/index.html               page that fetches and lists the books
├── public/css/styles.css
└── screenshots/
```

## Routes

| Method | URL | Controller function | Response |
|---|---|---|---|
| GET | `/api/books` | `getAllBooks` | `200` with all books |
| GET | `/api/books/:id` | `getBookById` | `200` with one book, or `404` if the id does not exist |

## How to run

```bash
cd 5.1P
npm install
npm start
```

Then open <http://localhost:3000>.
