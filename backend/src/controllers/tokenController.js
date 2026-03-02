import Token from '../models/Token.js';
import Department from '../models/Department.js';
import { generateTokenNumber } from '../utils/tokenGenerator.js';
import { calculateQueuePosition, calculateEstimatedWaitTime } from '../services/queueService.js';
import { detectPriority } from '../services/priorityService.js';

export const createToken = async (req, res) => {
  try {
    const { departmentId, category, notes } = req.body;

    const department = await Department.findById(departmentId);
    if (!department) {
      return res.status(404).json({ message: 'Department not found' });
    }

    // AI-based priority detection
    const detectedPriority = detectPriority(notes || '', category, department.type);

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const tokenCount = await Token.countDocuments({
      department: departmentId,
      createdAt: { $gte: todayStart }
    });

    const tokenNumber = generateTokenNumber(department.name, tokenCount + 1);

    const queuePosition = await calculateQueuePosition(departmentId, detectedPriority);
    const estimatedWaitTime = await calculateEstimatedWaitTime(departmentId, queuePosition);

    const token = await Token.create({
      tokenNumber,
      user: req.user._id,
      department: departmentId,
      category,
      priority: detectedPriority,
      queuePosition,
      estimatedWaitTime,
      notes
    });

    const populatedToken = await Token.findById(token._id)
      .populate('user', 'name email phone')
      .populate('department', 'name type');

    req.io.emit('tokenCreated', populatedToken);

    res.status(201).json(populatedToken);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTokens = async (req, res) => {
  try {
    const { departmentId, status } = req.query;
    const filter = {};
    
    if (req.user.role === 'admin' || req.user.role === 'counter_staff') {
      filter.department = req.user.assignedDepartment._id;
    } else if (departmentId) {
      filter.department = departmentId;
    }
    
    if (status) filter.status = status;

    const tokens = await Token.find(filter)
      .populate('user', 'name email phone')
      .populate('department', 'name type')
      .sort({ createdAt: -1 });

    res.json(tokens);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyTokens = async (req, res) => {
  try {
    const tokens = await Token.find({ 
      user: req.user._id,
      isDeletedByUser: false 
    })
      .populate('department', 'name type')
      .sort({ createdAt: -1 });
    res.json(tokens);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateTokenStatus = async (req, res) => {
  try {
    const { status, counter } = req.body;
    const updateData = { status };

    if (status === 'in_progress') {
      updateData.calledAt = new Date();
      if (counter) updateData.counter = counter;
    } else if (status === 'completed') {
      updateData.completedAt = new Date();
    }

    const token = await Token.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate('user', 'name email phone')
     .populate('department', 'name type');

    if (!token) {
      return res.status(404).json({ message: 'Token not found' });
    }

    req.io.emit('tokenUpdated', token);
    
    // Notify user when their turn comes
    if (status === 'in_progress') {
      req.io.emit(`userNotification_${token.user._id}`, {
        type: 'YOUR_TURN',
        message: `Your token ${token.tokenNumber} is now being called at counter ${counter}`,
        token
      });
    }

    res.json(token);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getQueueStats = async (req, res) => {
  try {
    const { departmentId } = req.params;

    const stats = await Token.aggregate([
      { $match: { department: mongoose.Types.ObjectId(departmentId) } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteToken = async (req, res) => {
  try {
    const { reason } = req.body;
    
    const token = await Token.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { 
        isDeletedByUser: true,
        deletedAt: new Date(),
        deletionReason: reason || null
      },
      { new: true }
    );

    if (!token) {
      return res.status(404).json({ message: 'Token not found' });
    }

    res.json({ message: 'Token deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
