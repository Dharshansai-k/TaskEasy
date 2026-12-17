import { body, param, query } from 'express-validator';

const statuses = ['pending', 'in-progress', 'completed'];
const priorities = ['low', 'medium', 'high'];

export const taskIdRule = [
  param('id').isMongoId().withMessage('A valid task ID is required')
];

export const listTaskRules = [
  query('status').optional().isIn(statuses).withMessage('Invalid task status'),
  query('priority').optional().isIn(priorities).withMessage('Invalid task priority'),
  query('search').optional().trim().isLength({ max: 100 }).withMessage('Search must be 100 characters or fewer')
];

export const createTaskRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 160 }),
  body('description').optional({ values: 'null' }).isString().isLength({ max: 2000 }),
  body('status').optional().isIn(statuses).withMessage('Invalid task status'),
  body('priority').optional().isIn(priorities).withMessage('Invalid task priority'),
  body('dueDate').optional({ values: 'null' }).isISO8601().withMessage('Due date must be a valid date')
];

export const updateTaskRules = [
  ...taskIdRule,
  body().custom((value) => Object.keys(value).length > 0).withMessage('At least one field is required'),
  body('title').optional().trim().notEmpty().isLength({ max: 160 }),
  body('description').optional({ values: 'null' }).isString().isLength({ max: 2000 }),
  body('status').optional().isIn(statuses).withMessage('Invalid task status'),
  body('priority').optional().isIn(priorities).withMessage('Invalid task priority'),
  body('dueDate').optional({ values: 'null' }).isISO8601().withMessage('Due date must be a valid date')
];
