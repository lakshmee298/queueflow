import mongoose from 'mongoose';

const tokenSchema = new mongoose.Schema({
  tokenNumber: {
    type: String,
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  category: {
    type: String,
    required: true
  },
  counter: {
    type: String
  },
  status: {
    type: String,
    enum: ['waiting', 'in_progress', 'completed', 'cancelled', 'no_show'],
    default: 'waiting'
  },
  priority: {
    type: String,
    enum: ['normal', 'medium', 'high', 'emergency'],
    default: 'normal'
  },
  queuePosition: {
    type: Number
  },
  estimatedWaitTime: {
    type: Number
  },
  notes: String,
  calledAt: Date,
  completedAt: Date,
  isDeletedByUser: {
    type: Boolean,
    default: false
  },
  deletedAt: Date,
  deletionReason: String
}, {
  timestamps: true
});

tokenSchema.index({ department: 1, status: 1, createdAt: 1 });

export default mongoose.model('Token', tokenSchema);
