// Service layer: reads and writes the books in MongoDB using the Book model.
// No Express code here - only data access.
const Book = require('../models/book.model');

// The only fields a client may send
const EDITABLE_FIELDS = ['title', 'author', 'year', 'genre', 'summary', 'price'];
const ALLOWED_FIELDS = ['id', ...EDITABLE_FIELDS];

// An error the controller turns into 400 Bad Request
const badInput = (message) => {
    const err = new Error(message);
    err.name = 'BadInputError';
    return err;
};

// Safe write: refuse the whole request if it has any field we do not know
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
    return new Book(data).save(); // save() runs the schema rules
};

// Replaces every editable field, so a missing field fails its "required" rule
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
    return book.save(); // save() runs the same schema rules as create
};

module.exports = {
    getAllBooks,
    getBookById,
    createBook,
    updateBook
};
