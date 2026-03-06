const { ApiError } = require('../utils/errors');

const errorHandler = (err, req, res, next) => {
    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({
            error: err.message,
        });
    }

    console.error('Unhandled Error:', err);

    return res.status(500).json({
        error: 'Internal server error',
    });
};

module.exports = { errorHandler };
