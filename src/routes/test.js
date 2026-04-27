const express = require('express');
const router = express.Router();
const Test = require('../models/Test');

router.get('/', async (req, res) => {
    try {
        const testDoc = await Test.create({ 
            message: 'Database connection successful!' 
        });

        const tests = await Test.find().sort({ timestamp: -1 }).limit(5);

        res.json({
            status: 'Database connected',
            lastWrite: testDoc,
            recentEntries: tests
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
