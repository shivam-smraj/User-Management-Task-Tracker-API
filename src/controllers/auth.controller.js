const authService = require('../services/auth.service');
const { z } = require('zod');
const { ApiError } = require('../utils/errors');

const registerSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    role: z.enum(['USER', 'ADMIN']).optional(),
});

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(1, 'Password is required'),
});

const register = async (req, res, next) => {
    try {
        const validatedData = registerSchema.parse(req.body);
        const result = await authService.register(validatedData.email, validatedData.password, validatedData.role);
        res.status(201).json({
            message: 'User registered successfully',
            user: result
        });
    } catch (err) {
        if (err instanceof z.ZodError) {
            return next(new ApiError(400, err.errors[0].message));
        }
        next(err);
    }
};

const login = async (req, res, next) => {
    try {
        const validatedData = loginSchema.parse(req.body);
        const result = await authService.login(validatedData.email, validatedData.password);
        res.status(200).json({
            message: 'Login successful',
            ...result
        });
    } catch (err) {
        if (err instanceof z.ZodError) {
            return next(new ApiError(400, err.errors[0].message));
        }
        next(err);
    }
};

module.exports = { register, login };
