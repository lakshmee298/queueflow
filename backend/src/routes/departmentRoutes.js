import express from 'express';
import {
  createDepartment,
  getDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment
} from '../controllers/departmentController.js';
import { protect, authorize, checkDepartmentAccess } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(getDepartments)
  .post(protect, authorize('admin'), createDepartment);

router.route('/:id')
  .get(getDepartmentById)
  .put(protect, authorize('admin'), checkDepartmentAccess, updateDepartment)
  .delete(protect, authorize('admin'), checkDepartmentAccess, deleteDepartment);

export default router;
