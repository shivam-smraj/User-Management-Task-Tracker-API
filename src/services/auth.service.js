const bcrypt = require('bcryptjs');
const { prisma } = require('../lib/prisma');
const { generateToken } = require('../utils/jwt');
const { ApiError } = require('../utils/errors');

const register = async (email, password, role) => {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        throw new ApiError(400, 'User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            role: role && role === 'ADMIN' ? 'ADMIN' : 'USER',
        },
    });

    return {
        id: user.id,
        email: user.email,
        role: user.role,
    };
};

const login = async (email, password) => {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
        throw new ApiError(401, 'Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        throw new ApiError(401, 'Invalid credentials');
    }

    const token = generateToken(user.id, user.role);

    return {
        user: {
            id: user.id,
            email: user.email,
            role: user.role,
        },
        token,
    };
};

module.exports = { register, login };
