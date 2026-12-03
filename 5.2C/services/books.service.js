// Service layer: reads the books from MongoDB using the Book model.
// No Express code here - only data access.
const Book = require('../models/book.model');

const getAllBooks = () => {
    return Book.find({}).sort({ id: 1 });
};

const getBookById = (id) => {
    return Book.findOne({ id: id });
};

module.exports = {
    getAllBooks,
    getBookById
};
