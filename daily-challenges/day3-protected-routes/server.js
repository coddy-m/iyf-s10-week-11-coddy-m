require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/database');
const authRoutes = require('./src/routes/auth');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Day 3 Server running on port ${PORT}`));
});
