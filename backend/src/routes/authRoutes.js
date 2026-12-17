import { Router } from 'express';
import { getCurrentUser, login, register } from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import validate from '../middleware/validateMiddleware.js';
import { loginRules, registerRules } from '../validators/authValidator.js';

const router = Router();

router.post('/register', registerRules, validate, register);
router.post('/login', loginRules, validate, login);
router.get('/me', protect, getCurrentUser);

export default router;
