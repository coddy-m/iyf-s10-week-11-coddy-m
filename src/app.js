const express = require('express');
const app = express();

app.use(express.json());

// Day 1 Challenge: Database test route
app.use('/api/test', require('./routes/test'));

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/users', require('./routes/users'));

// 404 Handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Global Error Handler
app.use(require('./middleware/errorHandler'));

module.exports = app;
