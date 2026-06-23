// ============================================================
// FILE: frontend/src/App.jsx
// PURPOSE: The root component of the React application.
//          It owns ALL shared state (books list, form data, alerts)
//          and passes data/functions down to child components as props.
//          Think of it as the "brain" that connects the UI to the API.
// ============================================================

import { useState, useEffect } from 'react';
import Navbar        from './components/Navbar';
import BookForm      from './components/BookForm';
import BookTable     from './components/BookTable';
import AlertMessage  from './components/AlertMessage';
import {
    fetchBooks,
    createBook,
    updateBook,
    deleteBook,
} from './services/bookService';

// ── Initial/blank state for the form inputs ──────────────────
const EMPTY_FORM = {
    title:          '',
    author:         '',
    genre:          '',
    published_year: '',
    price:          '',
};

function App() {
    // ── State declarations ───────────────────────────────────
    const [books,     setBooks]     = useState([]);       // Array of books from DB
    const [formData,  setFormData]  = useState(EMPTY_FORM); // Controlled form values
    const [editingId, setEditingId] = useState(null);     // ID of book being edited (null = add mode)
    const [loading,   setLoading]   = useState(true);     // Show spinner while fetching
    const [alert,     setAlert]     = useState({ message: '', type: '' }); // Notification

    // ── Load all books when the component first mounts ───────
    useEffect(() => {
        loadBooks();
    }, []); // Empty dependency array = run once on mount

    // ── Helper: auto-clear the alert after 3 seconds ─────────
    const showAlert = (message, type = 'success') => {
        setAlert({ message, type });
        setTimeout(() => setAlert({ message: '', type: '' }), 3000);
    };

    // ── Fetch books from the backend ──────────────────────────
    const loadBooks = async () => {
        setLoading(true);
        try {
            const response = await fetchBooks();
            setBooks(response.data); // response.data = array of book objects
        } catch (error) {
            showAlert('❌ Failed to load books. Is the backend running?', 'danger');
        } finally {
            setLoading(false);
        }
    };

    // ── Handle Add or Update form submission ──────────────────
    const handleSubmit = async () => {
        // Basic front-end validation
        if (!formData.title.trim() || !formData.author.trim()) {
            showAlert('⚠️ Title and Author are required!', 'warning');
            return;
        }

        try {
            if (editingId) {
                // UPDATE mode: send PUT request with the editingId
                await updateBook(editingId, formData);
                showAlert('✅ Book updated successfully!', 'success');
            } else {
                // ADD mode: send POST request
                await createBook(formData);
                showAlert('✅ Book added successfully!', 'success');
            }
            handleCancelEdit(); // Reset form and exit edit mode
            loadBooks();        // Refresh the table
        } catch (error) {
            showAlert('❌ Failed to save the book. Please try again.', 'danger');
        }
    };

    // ── Pre-fill the form for editing ─────────────────────────
    // Called when user clicks "Edit" on a table row
    const handleEdit = (book) => {
        setEditingId(book.id); // Switch to edit mode
        setFormData({
            title:          book.title          || '',
            author:         book.author         || '',
            genre:          book.genre          || '',
            published_year: book.published_year || '',
            price:          book.price          || '',
        });
        // Scroll smoothly to the top so the user sees the pre-filled form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // ── Reset form and exit edit mode ─────────────────────────
    const handleCancelEdit = () => {
        setEditingId(null);
        setFormData(EMPTY_FORM);
    };

    // ── Delete a book ─────────────────────────────────────────
    const handleDelete = async (id) => {
        // Confirm before deleting (a simple but effective UX guard)
        if (!window.confirm('Are you sure you want to delete this book?')) return;

        try {
            await deleteBook(id);
            showAlert('🗑️ Book deleted successfully!', 'success');
            loadBooks(); // Refresh the table
        } catch (error) {
            showAlert('❌ Failed to delete the book. Please try again.', 'danger');
        }
    };

    // ── Render ────────────────────────────────────────────────
    return (
        <div className="min-vh-100 bg-light">
            {/* Top navigation bar */}
            <Navbar />

            <div className="container py-4">

                {/* Alert / notification banner */}
                <AlertMessage
                    message={alert.message}
                    type={alert.type}
                    onClose={() => setAlert({ message: '', type: '' })}
                />

                {/* Add / Edit form */}
                <BookForm
                    formData={formData}
                    setFormData={setFormData}
                    editingId={editingId}
                    onSubmit={handleSubmit}
                    onCancelEdit={handleCancelEdit}
                />

                {/* Books table */}
                <BookTable
                    books={books}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    loading={loading}
                />
            </div>
        </div>
    );
}

export default App;
