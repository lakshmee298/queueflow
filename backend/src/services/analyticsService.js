import Token from '../models/Token.js';
import Department from '../models/Department.js';

export const getDepartmentStats = async (departmentId) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [total, waiting, inProgress, completed, cancelled] = await Promise.all([
    Token.countDocuments({ department: departmentId }),
    Token.countDocuments({ department: departmentId, status: 'waiting' }),
    Token.countDocuments({ department: departmentId, status: 'in_progress' }),
    Token.countDocuments({ department: departmentId, status: 'completed', createdAt: { $gte: today } }),
    Token.countDocuments({ department: departmentId, status: 'cancelled' })
  ]);

  return { total, waiting, inProgress, completedToday: completed, cancelled };
};

export const getOverallStats = async () => {
  const [totalDepartments, totalTokens, activeTokens] = await Promise.all([
    Department.countDocuments({ isActive: true }),
    Token.countDocuments(),
    Token.countDocuments({ status: { $in: ['waiting', 'in_progress'] } })
  ]);

  return { totalDepartments, totalTokens, activeTokens };
};

export const getAverageWaitTime = async (departmentId) => {
  const completedTokens = await Token.find({
    department: departmentId,
    status: 'completed',
    calledAt: { $exists: true },
    createdAt: { $exists: true }
  });

  if (completedTokens.length === 0) return 0;

  const totalWaitTime = completedTokens.reduce((sum, token) => {
    const waitTime = (new Date(token.calledAt) - new Date(token.createdAt)) / 60000; // minutes
    return sum + waitTime;
  }, 0);

  return Math.round(totalWaitTime / completedTokens.length);
};
