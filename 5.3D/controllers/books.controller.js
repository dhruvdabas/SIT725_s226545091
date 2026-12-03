// Import the service
const booksService = require('../services/books.service');

// Controller uses the service to get data
exports.getAllBooks = async (req, res, next) => {
    try {
        const items = await booksService.getAllBooks();
        res.status(200).json({
            statusCode: 200,
            data: items,
            message: 'Books retrieved using service'
        });
    } catch (err) {
        next(err);
    }
};

exports.getBookById = async (req, res, next) => {
    try {
        const book = await booksService.getBookById(req.params.id);

        if (!book) {
            return res.status(404).json({ statusCode: 404, message: 'Book not found' });
        }

        res.status(200).json({
            statusCode: 200,
            data: book,
            message: 'Book retrieved using service'
        });
    } catch (err) {
        next(err);
    }
};

exports.createBook = async (req, res, next) => {
    try {
        const book = await booksService.createBook(req.body);
        res.status(201).json({
            statusCode: 201,
            data: book,
            message: 'Book created using service'
        });
    } catch (err) {
        sendWriteError(err, res, next);
    }
};

exports.updateBook = async (req, res, next) => {
    try {
        const book = await booksService.updateBook(req.params.id, req.body);

        if (!book) {
            return res.status(404).json({ statusCode: 404, message: 'Book not found' });
        }

        res.status(200).json({
            statusCode: 200,
            data: book,
            message: 'Book updated using service'
        });
    } catch (err) {
        sendWriteError(err, res, next);
    }
};

// Turns an error from a create or update into the right HTTP status
function sendWriteError(err, res, next) {
    // Unknown field, changed id, or a body that is not an object
    if (err.name === 'BadInputError') {
        return res.status(400).json({ statusCode: 400, message: err.message });
    }
    // One or more schema rules failed: list a message for each field
    if (err.name === 'ValidationError') {
        const errors = {};
        for (const field in err.errors) {
            const e = err.errors[field];
            errors[field] = e.name === 'CastError' ? `${field} has the wrong type (expected ${e.kind})` : e.message;
        }
        return res.status(400).json({ statusCode: 400, message: 'Validation failed', errors });
    }
    // MongoDB duplicate key error from the unique index on id
    if (err.code === 11000) {
        return res.status(409).json({ statusCode: 409, message: 'A book with this id already exists' });
    }
    next(err);
}
