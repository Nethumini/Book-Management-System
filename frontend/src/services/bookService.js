

import axios from 'axios';

// Base URL — Vite proxies /books to http://localhost:5000/books
const BASE_URL = '/books';

// ─── Fetch all books ────────────────────────────────────────
export const fetchBooks = () => axios.get(BASE_URL);

// ─── Fetch a single book by ID ──────────────────────────────
export const fetchBookById = (id) => axios.get(`${BASE_URL}/${id}`);

// ─── Create a new book ──────────────────────────────────────
// bookData is an object: { title, author, genre, published_year, price }
export const createBook = (bookData) => axios.post(BASE_URL, bookData);

// ─── Update an existing book ────────────────────────────────
export const updateBook = (id, bookData) => axios.put(`${BASE_URL}/${id}`, bookData);

// ─── Delete a book ──────────────────────────────────────────
export const deleteBook = (id) => axios.delete(`${BASE_URL}/${id}`);
