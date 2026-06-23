// ============================================================
// FILE: frontend/vite.config.js
// PURPOSE: Configuration for Vite (the build tool / dev server).
//          We enable the React plugin for JSX support and configure
//          a proxy so API calls to /books are forwarded to the backend.
// ============================================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()], // Enable React JSX transform

    server: {
        port: 3000,   // Frontend runs on http://localhost:3000
        proxy: {
            // Any request starting with /books will be forwarded to the backend.
            // This avoids CORS issues during development and lets us use
            // relative URLs like axios.get('/books') in the React code.
            '/books': {
                target: 'http://localhost:5000',
                changeOrigin: true,
            },
        },
    },
});
