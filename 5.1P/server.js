const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const booksRoutes = require('./routes/books.routes');

app.use(express.static(__dirname + '/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Mount the books routes at /api/books
app.use('/api/books', booksRoutes);

app.listen(port, () => {
    console.log('App listening to: ' + port);
});
