
const { Pool } = require('pg');   // Import Pool class from the 'pg' (node-postgres) library
require('dotenv').config();        // Load variables from the .env file into process.env

// Create a new connection pool using environment variables
const pool = new Pool({
    host:     process.env.DB_HOST,      // e.g., 'localhost'
    port:     process.env.DB_PORT,      // e.g., 5432
    user:     process.env.DB_USER,      // e.g., 'postgres'
    password: process.env.DB_PASSWORD,  // Your PostgreSQL password
    database: process.env.DB_NAME,      // e.g., 'book_management'
});

// Test the connection when the server starts
pool.connect((err, client, release) => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
    } else {
        console.log('✅ Connected to PostgreSQL database successfully!');
        release(); // Release the client back to the pool after the test
    }
});

// Export the pool so other files can use it to query the database
module.exports = pool;
