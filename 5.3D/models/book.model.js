// Model: defines what a book looks like in MongoDB and the rules each field must follow
const mongoose = require('mongoose');

const GENRES = [
    'Science Fiction', 'Classic', 'Historical Fiction', 'Fantasy', 'Fiction', 'Mystery', 'Thriller',
    'Romance', 'Horror', 'Poetry', 'Biography', 'History', 'Non-Fiction', 'Children', 'Other'
];

// "cast: false" stops Mongoose from quietly converting types (e.g. 123 to "123")
const BookSchema = new mongoose.Schema({
    id: {
        type: String,
        cast: false,
        required: [true, 'id is required'],
        unique: true,
        immutable: true,
        match: [/^b[1-9][0-9]{0,14}$/, 'id must be "b" followed by a number of 1 to 15 digits, e.g. b6']
    },
    title: {
        type: String,
        cast: false,
        trim: true,
        required: [true, 'title is required'],
        maxlength: [200, 'title must be at most 200 characters']
    },
    author: {
        type: String,
        cast: false,
        trim: true,
        required: [true, 'author is required'],
        minlength: [2, 'author must be at least 2 characters'],
        maxlength: [100, 'author must be at most 100 characters'],
        match: [/^[\p{L}\p{M} .,'’&-]+$/u, 'author can only contain letters, spaces and . , \' & -']
    },
    year: {
        type: Number,
        cast: false,
        required: [true, 'year is required'],
        min: [1450, 'year must be 1450 or later'],
        validate: [
            { validator: Number.isInteger, message: 'year must be a whole number' },
            // Checked on every save, so the limit moves forward each year
            { validator: v => v <= new Date().getFullYear(), message: 'year cannot be in the future' }
        ]
    },
    genre: {
        type: String,
        cast: false,
        required: [true, 'genre is required'],
        enum: { values: GENRES, message: 'genre must be one of: ' + GENRES.join(', ') }
    },
    summary: {
        type: String,
        cast: false,
        trim: true,
        required: [true, 'summary is required'],
        minlength: [10, 'summary must be at least 10 characters'],
        maxlength: [1000, 'summary must be at most 1000 characters']
    },
    // Price in AUD. Stored as Decimal128, read back as a string such as "29.99"
    price: {
        type: mongoose.Schema.Types.Decimal128,
        required: [true, 'price is required'],
        get: v => v?.toString(),
        validate: [
            { validator: v => /^-?\d+(\.\d{1,2})?$/.test(v.toString()), message: 'price must be an amount with at most 2 decimal places' },
            { validator: v => Number(v.toString()) >= 0.01, message: 'price must be at least 0.01 AUD' },
            { validator: v => Number(v.toString()) <= 1000, message: 'price must be at most 1000 AUD' }
        ]
    }
}, {
    // "id" is our own field (b1, b2, ...), so turn off Mongoose's built-in id
    id: false,
    toJSON: {
        getters: true,
        transform(doc, ret) {
            delete ret.__v;
            return ret;
        }
    }
});

module.exports = mongoose.model('Book', BookSchema);
