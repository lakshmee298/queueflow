import mongoose from 'mongoose';

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  type: {
    type: String,
    required: true,
    enum: ['hospital', 'bank', 'government', 'service_center', 'other']
  },
  categories: [{
    name: String,
    description: String,
    priority: {
      type: Number,
      default: 0
    }
  }],
  counters: [{
    counterNumber: String,
    isActive: {
      type: Boolean,
      default: true
    },
    currentToken: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Token'
    }
  }],
  workingHours: {
    start: String,
    end: String
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Department', departmentSchema);
