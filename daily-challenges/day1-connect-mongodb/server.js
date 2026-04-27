require('dotenv').config();
const express = require('express');
const connectDB = require('./src/config/database');
const testRoutes = require('./src/routes/test');

const app = express();
app.use(express.json());
app.use('/api/test', testRoutes);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Day 1 Server running on port ${PORT}`));
});
