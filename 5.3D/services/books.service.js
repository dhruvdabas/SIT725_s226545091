const Book = require('../models/book.model');

const EDITABLE_FIELDS = ['title', 'author', 'year', 'genre', 'summary', 'price'];
const ALLOWED_FIELDS = ['id', ...EDITABLE_FIELDS];

const badInput = (message) => {
    const err = new Error(message);
    err.name = 'BadInputError';
    return err;
};

const checkFields = (data) => {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw badInput('Request body must be a JSON object');
    }
    const unknown = Object.keys(data).filter(field => !ALLOWED_FIELDS.includes(field));
    if (unknown.length > 0) {
        throw badInput('Unknown field(s) not allowed: ' + unknown.join(', '));
    }
};

const getAllBooks = () => {
    return Book.find({}).sort({ id: 1 });
};

const getBookById = (id) => {
    return Book.findOne({ id: id });
};

const createBook = async (data) => {
    checkFields(data);
    return new Book(data).save();
};

const updateBook = async (id, data) => {
    checkFields(data);

    const book = await Book.findOne({ id: id });
    if (!book) return null;

    if (data.id !== undefined && data.id !== book.id) {
        throw badInput('id cannot be changed');
    }
    for (const field of EDITABLE_FIELDS) {
        book.set(field, data[field]);
    }
    return book.save();
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook
};
