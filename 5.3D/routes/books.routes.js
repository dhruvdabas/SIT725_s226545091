// Routes: map each URL to a controller function. No logic here.
const express = require('express');
const router = express.Router();

// Import all controllers via index.js
const Controllers = require('../controllers');

router.get('/', Controllers.booksController.getAllBooks);
router.get('/:id', Controllers.booksController.getBookById);

// Safe writes
router.post('/', Controllers.booksController.createBook);
router.put('/:id', Controllers.booksController.updateBook);

module.exports = router;
