const { prisma } = require('../lib/prisma');
const { ApiError } = require('../utils/errors');

const getUserById = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            role: true,
            createdAt: true
        }
    });

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    return user;
};

const getAllUsers = async () => {
    return prisma.user.findMany({
        select: {
            id: true,
            email: true,
            role: true,
            createdAt: true
        }
    });
};

const deleteUser = async (userId) => {
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
        throw new ApiError(404, 'User not found');
    }

    await prisma.user.delete({
        where: { id: userId }
    });

    return { message: 'User deleted successfully' };
};

module.exports = { getUserById, getAllUsers, deleteUser };
