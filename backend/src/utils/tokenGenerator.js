export const generateTokenNumber = (departmentName, count) => {
  const prefix = departmentName
    .substring(0, 3)
    .toUpperCase()
    .replace(/[^A-Z]/g, '');
  
  const paddedCount = String(count).padStart(4, '0');
  return `${prefix}${paddedCount}`;
};

export const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const generateOTP = (length = 6) => {
  return Math.floor(Math.random() * Math.pow(10, length))
    .toString()
    .padStart(length, '0');
};
