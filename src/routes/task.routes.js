const { Router } = require('express');
const taskController = require('../controllers/task.controller');
const { authenticate } = require('../middlewares/auth.middleware');

const router = Router();

// All task routes require authentication
router.use(authenticate);

router.post('/', taskController.createTask);
router.get('/', taskController.getTasks);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
