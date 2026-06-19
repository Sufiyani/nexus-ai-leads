import express from 'express';
import { createLead, getLeads, updateLead, deleteLead } from '../controllers/leadController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', createLead); // Public endpoint for form
router.get('/', protect, getLeads);
router.put('/:id', protect, updateLead);
router.delete('/:id', protect, deleteLead);

export default router;
