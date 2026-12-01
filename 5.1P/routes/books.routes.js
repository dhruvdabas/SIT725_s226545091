// Routes: map each URL to a controller function. No logic here.

const express = require('express');
const router = express.Router();
const booksController = require('../controllers/books.controller');

router.get('/', booksController.getAllBooks);
router.get('/:id', booksController.getBookById);

module.exports = router;
