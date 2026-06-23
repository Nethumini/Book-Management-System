// ============================================================
// FILE: backend/src/server.js
// PURPOSE: The main entry point for the Express backend server.
//          It sets up middleware (CORS, JSON parsing), mounts the
//          API routes, and starts listening for incoming requests.
// ============================================================

const express    = require('express');
const cors       = require('cors');
require('dotenv').config(); // Load .env variables as early as possible

const bookRoutes = require('./routes/bookRoutes'); // Import our book routes

const app  = express();
const PORT = process.env.PORT || 5000;

// ─────────────────────────────────────────────────────────────
// Middleware
// Middleware runs on EVERY request before it reaches a route.
// ─────────────────────────────────────────────────────────────

// Enable CORS so the React frontend (on a different port) can talk to this server
app.use(cors());

// Parse incoming JSON request bodies (needed for POST and PUT)
app.use(express.json());

// ─────────────────────────────────────────────────────────────
// Routes
// ─────────────────────────────────────────────────────────────

// Mount book routes: any request to /books will be handled by bookRoutes
app.use('/books', bookRoutes);

// Root endpoint – useful to verify the server is running
app.get('/', (req, res) => {
    res.json({ message: '📚 Book Management API is running!' });
});

// 404 handler for any unknown routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Global error handler (catches any unhandled errors passed via next(err))
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err.message);
    res.status(500).json({ error: 'Internal server error' });
});

// ─────────────────────────────────────────────────────────────
// Start the Server
// ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
