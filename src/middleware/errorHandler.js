const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map(e => e.message);
        return res.status(400).json({ errors: messages });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({ error: `Invalid ${err.path}: ${err.value}` });
    }

    if (err.code === 11000) {
        return res.status(400).json({ error: 'Duplicate field value entered' });
    }

    res.status(err.status || 500).json({
        error: err.message || 'Server Error'
    });
};

module.exports = errorHandler;
