import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

export const register = async (req, res) => {
  try {
    const { name, email, phone, password, role, assignedDepartment } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    if ((role === 'admin' || role === 'counter_staff') && !assignedDepartment) {
      return res.status(400).json({ message: 'Department assignment required for admin/staff' });
    }

    const user = await User.create({ 
      name, 
      email, 
      phone, 
      password, 
      role: role || 'user',
      assignedDepartment: assignedDepartment || null
    });

    const populatedUser = await User.findById(user._id).select('-password').populate('assignedDepartment');

    res.status(201).json({
      _id: populatedUser._id,
      name: populatedUser.name,
      email: populatedUser.email,
      phone: populatedUser.phone,
      role: populatedUser.role,
      assignedDepartment: populatedUser.assignedDepartment,
      createdAt: populatedUser.createdAt,
      token: generateToken(populatedUser._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).populate('assignedDepartment');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      assignedDepartment: user.assignedDepartment,
      createdAt: user.createdAt,
      token: generateToken(user._id)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProfile = async (req, res) => {
  res.json(req.user);
};
