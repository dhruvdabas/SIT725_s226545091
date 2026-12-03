// Model: defines what a book looks like in MongoDB
const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    author: { type: String, required: true },
    year: { type: Number, required: true },
    genre: { type: String, required: true },
    summary: { type: String, required: true },
    // Price in AUD. Stored as Decimal128, read back as a string such as "29.99"
    price: { type: mongoose.Schema.Types.Decimal128, required: true, get: v => v?.toString() }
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
