const express = require('express');
const app= express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const books = [
    { title: 'To Kill a Mockingbird', author: 'Harper Lee' },
    { title: '1984', author: 'George Orwell' },
    { title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
    { title: 'Pride and Prejudice', author: 'Jane Austen' }
];

app.get('/books', (req, res) => {
    res.send(books);
});
 
app.put('/books/:title', (req, res) => {
    const title = req.params.title;
    const newAuthor = req.body.author;
    const book = books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (book) {
        book.author = newAuthor;
        res.send({ message: `Book "${title}" updated successfully`, book });
    } else {
        res.status(404).send({ message: `Book "${title}" not found` });
    }
});

app.post('/books', (req, res) => {
    const { title, author } = req.body; 
    if (!title || !author) {
        return res.status(400).send({ message: 'Title and author are required' });
    }   
    const newBook = { title, author };
    books.push(newBook); 
    res.status(201).send({ message: `Book "${title}" added successfully`, book: newBook });
});

app.patch('/books/:title', (req, res) => {
    const title = req.params.title;
    const newAuthor = req.body.author;
    const book = books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (book) {
        book.author = newAuthor;
        res.send({ message: `Book "${title}" updated successfully`, book });
    } else {
        res.status(404).send({ message: `Book "${title}" not found` });
    }       

app.delete('/books/:title', (req, res) => {
    const title = req.params.title;

    // Find the index of the book with matching title
    const index = books.findIndex(book => book.title === title);

    if (index !== -1) {
        // Remove the book from the array
        const removedBook = books.splice(index, 1)[0];
        res.send({ message: `Book "${removedBook.title}" deleted successfully` });
    } else {
        res.status(500).send({ message: `Book "${title}" not found` });
    }
});

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`);
});