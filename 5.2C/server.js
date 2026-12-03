const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = 3000;

// Connect to MongoDB (same database that scripts/seed.js fills)
mongoose.connect('mongodb://localhost:27017/booksDB')
    .catch(err => console.error('MongoDB connection error:', err.message));

mongoose.connection.on('connected', () => {
    console.log('Connected to MongoDB: ' + mongoose.connection.name);
});

app.use(express.static(__dirname + '/public'));

// Import route file
const booksRoutes = require('./routes/books.routes');

// Mount the routes at /api/books
app.use('/api/books', booksRoutes);

// 404 and error handlers
app.use((req, res) => res.status(404).json({ statusCode: 404, message: 'Not found' }));
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ statusCode: 500, message: 'Server error' });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
