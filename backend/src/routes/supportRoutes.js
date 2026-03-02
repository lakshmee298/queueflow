import express from 'express';
import { createTicket, getMyTickets, getAllTickets, respondToTicket } from '../controllers/supportController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createTicket);
router.get('/my-tickets', protect, getMyTickets);
router.get('/', protect, authorize('admin', 'counter_staff'), getAllTickets);
router.put('/:id/respond', protect, authorize('admin', 'counter_staff'), respondToTicket);

export default router;
