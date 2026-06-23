
const pool = require('../config/db');


// GET books 
const getAllBooks = async (req, res) => {
    try {
        // SQL query: get all books, newest first
        const result = await pool.query('SELECT * FROM books ORDER BY id DESC');
        res.status(200).json(result.rows); // Send the array of books as JSON
    } catch (error) {
        console.error('Error fetching books:', error.message);
        res.status(500).json({ error: 'Server error while fetching books' });
    }
};


// GET books/:id  
const getBookById = async (req, res) => {
    try {
        const { id } = req.params; // Extract the ID from the URL (e.g., /books/3 → id = 3)
        const result = await pool.query('SELECT * FROM books WHERE id = $1', [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.status(200).json(result.rows[0]); // Send the single book object
    } catch (error) {
        console.error('Error fetching book:', error.message);
        res.status(500).json({ error: 'Server error while fetching book' });
    }
};


// POST books  

const createBook = async (req, res) => {
    try {
        // Destructure the fields sent in the request body
        const { title, author, genre, published_year, price } = req.body;

        // Validate required fields
        if (!title || !author) {
            return res.status(400).json({ error: 'Title and Author are required fields' });
        }

        // Insert into the database; RETURNING * gives us the newly created row
        const result = await pool.query(
            `INSERT INTO books (title, author, genre, published_year, price)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING *`,
            [title, author, genre, published_year, price]
        );

        res.status(201).json(result.rows[0]); // 201 = Created
    } catch (error) {
        console.error('Error creating book:', error.message);
        res.status(500).json({ error: 'Server error while creating book' });
    }
};


// PUT books/:id 

const updateBook = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, author, genre, published_year, price } = req.body;

        if (!title || !author) {
            return res.status(400).json({ error: 'Title and Author are required fields' });
        }

        const result = await pool.query(
            `UPDATE books
             SET title = $1, author = $2, genre = $3, published_year = $4, price = $5
             WHERE id = $6
             RETURNING *`,
            [title, author, genre, published_year, price, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.status(200).json(result.rows[0]); // Send back the updated book
    } catch (error) {
        console.error('Error updating book:', error.message);
        res.status(500).json({ error: 'Server error while updating book' });
    }
};


// DELETE books/:id  

const deleteBook = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            'DELETE FROM books WHERE id = $1 RETURNING *',
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Book not found' });
        }

        res.status(200).json({ message: 'Book deleted successfully', book: result.rows[0] });
    } catch (error) {
        console.error('Error deleting book:', error.message);
        res.status(500).json({ error: 'Server error while deleting book' });
    }
};

// Export all controller functions so routes can use them
module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
