const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('./models/Admin');
require('dotenv').config({ path: __dirname + '/.env' });

const createSuperAdmin = async () => {
  try {
    console.log('Mongo URI:', process.env.MONGODB_URI);

    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    const existingAdmin = await Admin.findOne({ email: 'zaid@gmail.com' });

    if (existingAdmin) {
      console.log('⚠️ Super admin already exists');
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash('123456', 10);

    await Admin.create({
      name: 'Zaid Khan',
      email: 'zaid@gmail.com',
      password: hashedPassword,
      role: 'super-admin'
    });

    console.log('✅ Super admin created successfully');
    console.log('📧 Email: zaid@gmail.com');
    console.log('🔑 Password: 123456');
    console.log('⚠️ Please change the password after first login');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

createSuperAdmin();
