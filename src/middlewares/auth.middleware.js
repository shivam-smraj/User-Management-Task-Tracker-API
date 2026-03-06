const { verifyToken } = require('../utils/jwt');
const { ApiError } = require('../utils/errors');

const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new ApiError(401, 'Authentication token missing or invalid');
        }

        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);

        req.user = decoded;
        next();
    } catch (error) {
        next(new ApiError(401, 'Invalid or expired token'));
    }
};

const authorizeRole = (roles) => {
    return (req, res, next) => {
        if (!req.user) {
            return next(new ApiError(401, 'User not authenticated'));
        }

        if (!roles.includes(req.user.role)) {
            return next(new ApiError(403, 'Forbidden: Insufficient permissions'));
        }

        next();
    };
};

module.exports = { authenticate, authorizeRole };
