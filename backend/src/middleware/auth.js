import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  try {
    let token;
    
    if (req.headers.authorization?.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password').populate('assignedDepartment');
    
    if (!req.user) {
      return res.status(401).json({ message: 'User not found' });
    }

    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `User role ${req.user.role} is not authorized` 
      });
    }
    next();
  };
};

export const checkDepartmentAccess = async (req, res, next) => {
  try {
    if (req.user.role === 'user') {
      return next();
    }

    if (req.user.role === 'admin' || req.user.role === 'counter_staff') {
      if (!req.user.assignedDepartment) {
        return res.status(403).json({ message: 'No department assigned' });
      }

      const departmentId = req.params.id || req.params.departmentId || req.body.departmentId;
      
      if (departmentId && req.user.assignedDepartment._id.toString() !== departmentId.toString()) {
        return res.status(403).json({ message: 'Access denied to this department' });
      }
    }

    next();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
