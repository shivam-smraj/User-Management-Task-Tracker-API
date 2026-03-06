const { Router } = require('express');
const userController = require('../controllers/user.controller');
const { authenticate, authorizeRole } = require('../middlewares/auth.middleware');

const router = Router();

// All user routes require authentication
router.use(authenticate);

// Get own profile
router.get('/me', userController.getMe);

// Admin only routes
router.get('/', authorizeRole(['ADMIN']), userController.getAllUsers);
router.delete('/:id', authorizeRole(['ADMIN']), userController.deleteUser);

module.exports = router;
