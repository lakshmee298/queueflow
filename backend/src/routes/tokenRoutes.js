import express from 'express';
import {
  createToken,
  getTokens,
  getMyTokens,
  updateTokenStatus,
  getQueueStats,
  deleteToken
} from '../controllers/tokenController.js';
import { protect, authorize, checkDepartmentAccess } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createToken);
router.get('/', protect, getTokens);
router.get('/my-tokens', protect, getMyTokens);
router.put('/:id/status', protect, authorize('admin', 'counter_staff'), checkDepartmentAccess, updateTokenStatus);
router.delete('/:id', protect, deleteToken);
router.get('/stats/:departmentId', protect, checkDepartmentAccess, getQueueStats);

export default router;
