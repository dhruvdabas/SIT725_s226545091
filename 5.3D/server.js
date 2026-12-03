const express = require('express');
const mongoose = require('mongoose');
const app = express();
const PORT = 3000;

mongoose.connect('mongodb://localhost:27017/booksDB')
    .catch(err => console.error('MongoDB connection error:', err.message));

mongoose.connection.on('connected', () => {
    console.log('Connected to MongoDB: ' + mongoose.connection.name);
});

app.use(express.static(__dirname + '/public'));
app.use(express.json());

const booksRoutes = require('./routes/books.routes');

app.use('/api/books', booksRoutes);

app.get('/api/integrity-check42', (req, res) => res.status(204).end());

app.use((req, res) => res.status(404).json({ statusCode: 404, message: 'Not found' }));
app.use((err, req, res, next) => {
    if (err.status >= 400 && err.status < 500) {
        return res.status(err.status).json({ statusCode: err.status, message: 'Bad request: ' + err.message });
    }
    console.error(err);
    res.status(500).json({ statusCode: 500, message: 'Server error' });
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
