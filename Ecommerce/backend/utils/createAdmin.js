import bcrypt from 'bcryptjs';
import User from '../models/User.js';

export const createDefaultAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ email: 'admin@skincare.com' });

    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);

      const adminUser = new User({
        name: 'Admin',
        email: 'admin@skincare.com',
        password: hashedPassword,
        isAdmin: true,
      });

      await adminUser.save();
      console.log('✅ Default admin created');
    } else {
      console.log('✅ Admin already exists.');
    }
  } catch (err) {
    console.error('❌ Error creating admin:', err.message);
  }
};