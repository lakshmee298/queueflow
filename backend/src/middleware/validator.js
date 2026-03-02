import { body, validationResult } from 'express-validator';

export const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

export const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').isMobilePhone().withMessage('Valid phone number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  validate
];

export const loginValidation = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  validate
];

export const departmentValidation = [
  body('name').trim().notEmpty().withMessage('Department name is required'),
  body('type').isIn(['hospital', 'bank', 'government', 'service_center', 'other'])
    .withMessage('Invalid department type'),
  body('categories').isArray({ min: 1 }).withMessage('At least one category is required'),
  validate
];

export const tokenValidation = [
  body('departmentId').notEmpty().withMessage('Department ID is required'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('priority').optional().isIn(['normal', 'vip', 'emergency'])
    .withMessage('Invalid priority'),
  validate
];
