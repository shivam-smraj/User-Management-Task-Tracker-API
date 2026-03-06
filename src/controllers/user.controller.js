const userService = require('../services/user.service');

const getMe = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const user = await userService.getUserById(userId);
        res.status(200).json(user);
    } catch (err) {
        next(err);
    }
};

const getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);
    } catch (err) {
        next(err);
    }
};

const deleteUser = async (req, res, next) => {
    try {
        const id = req.params.id;
        const result = await userService.deleteUser(id);
        res.status(200).json(result);
    } catch (err) {
        next(err);
    }
};

module.exports = { getMe, getAllUsers, deleteUser };
