// Priority keywords for different department types
const hospitalKeywords = {
  emergency: ['emergency', 'critical', 'life-threatening', 'chest pain', 'heart attack', 'stroke', 'unconscious', 'not breathing', 'severe bleeding', 'accident', 'trauma', 'labor pain', 'heavy bleeding', 'miscarriage', 'suicide', 'overdose', 'cardiac arrest', 'seizure'],
  high: ['severe pain', 'high fever', 'serious infection', 'broken bone', 'fracture', 'heavy vomiting', 'very dizzy', 'acute', 'complications', 'cannot breathe', 'intense', 'difficulty breathing', 'severe injury'],
  medium: ['moderate pain', 'fever', 'infection', 'injury', 'sprain', 'persistent symptoms', 'chronic condition', 'follow-up urgent']
};

const otherDepartmentKeywords = {
  emergency: ['emergency', 'urgent', 'critical', 'immediate', 'stolen', 'fraud', 'hacked', 'blocked account', 'lost document', 'expiring today', 'deadline today', 'unauthorized transaction']
};

export const detectPriority = (text, category = '', departmentType = '') => {
  const lowerText = `${text} ${category}`.toLowerCase();
  const type = departmentType.toLowerCase();
  
  const isHospital = type.includes('hospital') || type.includes('clinic') || type.includes('medical');
  
  if (isHospital) {
    // Hospital: emergency > high > medium > normal
    if (hospitalKeywords.emergency.some(keyword => lowerText.includes(keyword))) {
      return 'emergency';
    }
    if (hospitalKeywords.high.some(keyword => lowerText.includes(keyword))) {
      return 'high';
    }
    if (hospitalKeywords.medium.some(keyword => lowerText.includes(keyword))) {
      return 'medium';
    }
    return 'normal';
  } else {
    // Other departments: only emergency or normal
    if (otherDepartmentKeywords.emergency.some(keyword => lowerText.includes(keyword))) {
      return 'emergency';
    }
    return 'normal';
  }
};

export const detectSupportPriority = (subject, message) => {
  const combinedText = `${subject} ${message}`.toLowerCase();
  
  const urgentWords = ['urgent', 'emergency', 'critical', 'immediately', 'asap', 'stuck', 'error', 'not working', 'broken', 'lost'];
  const highWords = ['problem', 'issue', 'help', 'cannot', 'unable', 'failed', 'wrong'];
  
  if (urgentWords.some(word => combinedText.includes(word))) {
    return 'high';
  }
  
  if (highWords.some(word => combinedText.includes(word))) {
    return 'medium';
  }
  
  return 'low';
};
