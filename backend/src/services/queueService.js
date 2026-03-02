import Token from '../models/Token.js';

export const calculateQueuePosition = async (departmentId, priority) => {
  // Count tokens by priority
  const emergencyCount = await Token.countDocuments({
    department: departmentId,
    status: 'waiting',
    priority: 'emergency'
  });

  const highCount = await Token.countDocuments({
    department: departmentId,
    status: 'waiting',
    priority: 'high'
  });

  const mediumCount = await Token.countDocuments({
    department: departmentId,
    status: 'waiting',
    priority: 'medium'
  });

  const normalCount = await Token.countDocuments({
    department: departmentId,
    status: 'waiting',
    priority: 'normal'
  });

  // Priority order: emergency > high > medium > normal
  if (priority === 'emergency') {
    return emergencyCount + 1;
  }
  if (priority === 'high') {
    return emergencyCount + highCount + 1;
  }
  if (priority === 'medium') {
    return emergencyCount + highCount + mediumCount + 1;
  }
  // normal
  return emergencyCount + highCount + mediumCount + normalCount + 1;
};

export const calculateEstimatedWaitTime = async (departmentId, queuePosition) => {
  const avgServiceTime = 10; // minutes per token
  return queuePosition * avgServiceTime;
};

export const updateQueuePositions = async (departmentId) => {
  const waitingTokens = await Token.find({
    department: departmentId,
    status: 'waiting'
  }).sort({ createdAt: 1 });

  for (let i = 0; i < waitingTokens.length; i++) {
    waitingTokens[i].queuePosition = i + 1;
    waitingTokens[i].estimatedWaitTime = (i + 1) * 10;
    await waitingTokens[i].save();
  }
};
