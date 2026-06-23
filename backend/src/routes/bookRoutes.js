// ============================================================
// FILE: backend/src/routes/bookRoutes.js
// PURPOSE: Defines all the URL endpoints for the Books API.
//          The router maps HTTP methods + URL paths to the
//          correct controller function. This keeps server.js clean.
// ============================================================

const express    = require('express');
const router     = express.Router(); // Create a mini Express app just for routes

// Import all the controller functions
const {
    getAllBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook,
} = require('../controllers/bookController');

// ─────────────────────────────────────────────────────────────
// Define Routes
// Base path is /books (set in server.js when we mount this router)
// ─────────────────────────────────────────────────────────────

router.get('/',      getAllBooks);    // GET    /books       → list all books
router.get('/:id',   getBookById);   // GET    /books/:id   → get one book
router.post('/',     createBook);    // POST   /books       → create a book
router.put('/:id',   updateBook);    // PUT    /books/:id   → update a book
router.delete('/:id',deleteBook);    // DELETE /books/:id   → delete a book

module.exports = router;
