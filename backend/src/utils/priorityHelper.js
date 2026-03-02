// Priority configuration by department type
export const getPriorityConfig = (departmentType) => {
  const type = departmentType.toLowerCase();
  const isHospital = type.includes('hospital') || type.includes('clinic') || type.includes('medical');
  
  if (isHospital) {
    return {
      allowedPriorities: ['emergency', 'high', 'medium', 'normal'],
      description: 'Hospital: Emergency → High → Medium → Normal'
    };
  } else {
    return {
      allowedPriorities: ['emergency', 'normal'],
      description: 'Emergency (urgent cases) or Normal queue'
    };
  }
};

export const getPriorityLabel = (priority) => {
  const labels = {
    emergency: '🚨 Emergency',
    high: '🔴 High',
    medium: '🟡 Medium',
    normal: '🟢 Normal'
  };
  return labels[priority] || priority;
};
