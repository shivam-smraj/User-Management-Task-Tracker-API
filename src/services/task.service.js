const { prisma } = require('../lib/prisma');
const { ApiError } = require('../utils/errors');

const createTask = async (userId, title, description) => {
    return prisma.task.create({
        data: {
            title,
            description,
            userId,
        },
    });
};

const getTasks = async (userId, role) => {
    if (role === 'ADMIN') {
        return prisma.task.findMany({
            include: {
                user: {
                    select: { email: true, id: true }
                }
            }
        });
    }

    return prisma.task.findMany({
        where: { userId },
    });
};

const updateTask = async (taskId, userId, role, updateData) => {
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    if (task.userId !== userId && role !== 'ADMIN') {
        throw new ApiError(403, 'Forbidden: You can only update your own tasks');
    }

    return prisma.task.update({
        where: { id: taskId },
        data: updateData,
    });
};

const deleteTask = async (taskId, userId, role) => {
    const task = await prisma.task.findUnique({ where: { id: taskId } });

    if (!task) {
        throw new ApiError(404, 'Task not found');
    }

    if (task.userId !== userId && role !== 'ADMIN') {
        throw new ApiError(403, 'Forbidden: You can only delete your own tasks');
    }

    await prisma.task.delete({
        where: { id: taskId },
    });

    return { message: 'Task deleted successfully' };
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
