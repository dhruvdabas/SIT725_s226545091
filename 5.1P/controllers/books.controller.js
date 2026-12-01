// Controller: receives the request, asks the service for data, sends the response.

const booksService = require('../services/books.service');

exports.getAllBooks = (req, res) => {
    const books = booksService.getAllBooks();
    res.status(200).json({ statusCode: 200, data: books, message: 'Success' });
};

exports.getBookById = (req, res) => {
    const book = booksService.getBookById(req.params.id);

    if (!book) {
        return res.status(404).json({ statusCode: 404, message: 'Book not found' });
    }

    res.status(200).json({ statusCode: 200, data: book, message: 'Success' });
};
