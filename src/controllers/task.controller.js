const taskService = require('../services/task.service');
const { z } = require('zod');
const { ApiError } = require('../utils/errors');

const createTaskSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().optional(),
});

const updateTaskSchema = z.object({
    title: z.string().min(1, 'Title cannot be empty').optional(),
    description: z.string().optional(),
    status: z.enum(['PENDING', 'COMPLETED']).optional(),
});

const createTask = async (req, res, next) => {
    try {
        const validatedData = createTaskSchema.parse(req.body);
        const result = await taskService.createTask(
            req.user.id,
            validatedData.title,
            validatedData.description
        );
        res.status(201).json(result);
    } catch (err) {
        if (err instanceof z.ZodError) {
            return next(new ApiError(400, err.errors[0].message));
        }
        next(err);
    }
};

const getTasks = async (req, res, next) => {
    try {
        const tasks = await taskService.getTasks(req.user.id, req.user.role);
        res.status(200).json(tasks);
    } catch (err) {
        next(err);
    }
};

const updateTask = async (req, res, next) => {
    try {
        const id = req.params.id;
        const validatedData = updateTaskSchema.parse(req.body);
        const result = await taskService.updateTask(
            id,
            req.user.id,
            req.user.role,
            validatedData
        );
        res.status(200).json(result);
    } catch (err) {
        if (err instanceof z.ZodError) {
            return next(new ApiError(400, err.errors[0].message));
        }
        next(err);
    }
};

const deleteTask = async (req, res, next) => {
    try {
        const id = req.params.id;
        const result = await taskService.deleteTask(id, req.user.id, req.user.role);
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
