export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

export const paginate = (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return { skip, limit: parseInt(limit) };
};

export const sanitizeUser = (user) => {
  const { password, __v, ...sanitized } = user.toObject();
  return sanitized;
};

export const isWorkingHours = (workingHours) => {
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();
  
  const [startHour, startMin] = workingHours.start.split(':').map(Number);
  const [endHour, endMin] = workingHours.end.split(':').map(Number);
  
  const startTime = startHour * 60 + startMin;
  const endTime = endHour * 60 + endMin;
  
  return currentTime >= startTime && currentTime <= endTime;
};

export const formatError = (error) => {
  if (error.name === 'ValidationError') {
    const errors = Object.values(error.errors).map(err => err.message);
    return { message: 'Validation Error', errors };
  }
  
  if (error.code === 11000) {
    return { message: 'Duplicate entry', field: Object.keys(error.keyPattern)[0] };
  }
  
  return { message: error.message || 'Internal Server Error' };
};
