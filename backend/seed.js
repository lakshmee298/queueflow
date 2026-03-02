import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Department from './src/models/Department.js';
import User from './src/models/User.js';

dotenv.config();

const sampleDepartments = [
  {
    name: 'City General Hospital',
    type: 'hospital',
    categories: [
      { name: 'Cardiology', description: 'Heart related issues', priority: 2 },
      { name: 'Neurology', description: 'Brain and nervous system', priority: 2 },
      { name: 'Orthopedics', description: 'Bone and joint issues', priority: 1 },
      { name: 'Emergency', description: 'Critical cases', priority: 3 },
      { name: 'General Checkup', description: 'Routine checkup', priority: 0 },
      { name: 'Pediatrics', description: 'Child healthcare', priority: 1 },
    ],
    counters: [
      { counterNumber: 'C1', isActive: true },
      { counterNumber: 'C2', isActive: true },
      { counterNumber: 'C3', isActive: true },
    ],
    workingHours: { start: '08:00', end: '20:00' },
    isActive: true,
  },
  {
    name: 'ABC Bank - Main Branch',
    type: 'bank',
    categories: [
      { name: 'Account Opening', description: 'New account services', priority: 1 },
      { name: 'Loan Services', description: 'Personal and business loans', priority: 1 },
      { name: 'Cash Deposit/Withdrawal', description: 'Cash transactions', priority: 0 },
      { name: 'Customer Support', description: 'General queries', priority: 0 },
      { name: 'Credit Card Services', description: 'Credit card related', priority: 1 },
    ],
    counters: [
      { counterNumber: 'B1', isActive: true },
      { counterNumber: 'B2', isActive: true },
      { counterNumber: 'B3', isActive: true },
      { counterNumber: 'B4', isActive: true },
    ],
    workingHours: { start: '09:00', end: '17:00' },
    isActive: true,
  },
  {
    name: 'DMV Office',
    type: 'government',
    categories: [
      { name: 'License Renewal', description: 'Renew driving license', priority: 1 },
      { name: 'New License', description: 'Apply for new license', priority: 1 },
      { name: 'Vehicle Registration', description: 'Register new vehicle', priority: 1 },
      { name: 'ID Card Services', description: 'State ID services', priority: 0 },
      { name: 'Driving Test', description: 'Schedule driving test', priority: 2 },
    ],
    counters: [
      { counterNumber: 'D1', isActive: true },
      { counterNumber: 'D2', isActive: true },
    ],
    workingHours: { start: '08:00', end: '16:00' },
    isActive: true,
  },
  {
    name: 'Tech Support Center',
    type: 'service_center',
    categories: [
      { name: 'Hardware Repair', description: 'Device repair services', priority: 1 },
      { name: 'Software Support', description: 'Software troubleshooting', priority: 0 },
      { name: 'Warranty Claims', description: 'Product warranty', priority: 1 },
      { name: 'Product Returns', description: 'Return and exchange', priority: 0 },
    ],
    counters: [
      { counterNumber: 'T1', isActive: true },
      { counterNumber: 'T2', isActive: true },
      { counterNumber: 'T3', isActive: true },
    ],
    workingHours: { start: '10:00', end: '19:00' },
    isActive: true,
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB Connected');

    // Clear existing data
    await Department.deleteMany({});
    console.log('Cleared existing departments');

    // Insert sample departments
    const departments = await Department.insertMany(sampleDepartments);
    console.log(`Inserted ${departments.length} departments`);

    // Create admin user
    const adminExists = await User.findOne({ email: 'admin@queueflow.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin User',
        email: 'admin@queueflow.com',
        phone: '1234567890',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Admin user created');
    }

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
