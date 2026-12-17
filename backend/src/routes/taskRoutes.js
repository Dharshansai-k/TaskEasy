import { Router } from 'express';
import {
  createTask,
  deleteTask,
  getStats,
  getTask,
  getTasks,
  updateTask
} from '../controllers/taskController.js';
import { protect } from '../middleware/authMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import {
  createTaskRules,
  listTaskRules,
  taskIdRule,
  updateTaskRules
} from '../validators/taskValidator.js';

const router = Router();

router.use(protect);
router.get('/stats', getStats);
router.get('/', listTaskRules, validate, getTasks);
router.post('/', createTaskRules, validate, createTask);
router.get('/:id', taskIdRule, validate, getTask);
router.put('/:id', updateTaskRules, validate, updateTask);
router.delete('/:id', taskIdRule, validate, deleteTask);

export default router;
