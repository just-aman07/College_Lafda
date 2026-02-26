const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const dotenv = require('dotenv');
dotenv.config();

const User = require('./models/User');
const Match = require('./models/Match');

const students = [
  { email: '24BCA10201@cuchd.in', name: 'Priya Sharma', bio: 'CSE student | Love coding & music 🎵', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/1.jpg'] },
  { email: '24BDA70234@cuchd.in', name: 'Riya Patel', bio: 'BDA student | Data Science enthusiast 📊', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/2.jpg'] },
  { email: '24BCE10345@cuchd.in', name: 'Ananya Singh', bio: 'ECE student | Robotics club member 🤖', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/3.jpg'] },
  { email: '24BCS50456@cuchd.in', name: 'Sneha Gupta', bio: 'CS student | Full stack developer 💻', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/4.jpg'] },
  { email: '24MBA10567@cuchd.in', name: 'Kavya Reddy', bio: 'MBA student | Marketing & branding 📈', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/5.jpg'] },
  { email: '24BCA10678@cuchd.in', name: 'Ishita Verma', bio: 'BCA student | UI/UX Designer 🎨', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/6.jpg'] },
  { email: '24BCE10789@cuchd.in', name: 'Meera Joshi', bio: 'Civil Engineering | Love travelling ✈️', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/7.jpg'] },
  { email: '24BCS50890@cuchd.in', name: 'Nisha Kapoor', bio: 'CS student | AI/ML researcher 🧠', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/8.jpg'] },
  { email: '24BDA70901@cuchd.in', name: 'Tanya Malhotra', bio: 'Data Analytics | Coffee addict ☕', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/9.jpg'] },
  { email: '24BCA10102@cuchd.in', name: 'Simran Kaur', bio: 'BCA student | Photography lover 📸', college: 'Chandigarh University', photos: ['http://localhost:3101/photos/10.jpg'] },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding');

    // Find your user account
    const myUser = await User.findOne({ email: '24BDA70122@cuchd.in' });
    if (!myUser) {
      console.log('Your account (24BDA70122@cuchd.in) not found. Please register first.');
      process.exit(1);
    }

    // Also update your profile with name and college
    myUser.name = myUser.name || 'Aman Gupta';
    myUser.college = 'Chandigarh University';
    await myUser.save();
    console.log('Updated your profile');

    const passwordHash = await bcrypt.hash('123456789', 12);
    const createdUsers = [];

    for (const student of students) {
      // Remove existing user with same email if any
      await User.deleteOne({ email: student.email });

      const user = new User({
        email: student.email,
        passwordHash,
        name: student.name,
        bio: student.bio,
        college: student.college,
        photos: student.photos,
        otpVerified: true,
      });
      await user.save();
      createdUsers.push(user);
      console.log(`Created: ${student.name} (${student.email})`);
    }

    // Create matches between your account and all 10 students
    // Remove old matches first
    await Match.deleteMany({
      $or: [{ user1: myUser._id }, { user2: myUser._id }]
    });

    for (const user of createdUsers) {
      const match = new Match({
        user1: myUser._id,
        user2: user._id,
      });
      await match.save();
      console.log(`Matched with: ${user.name}`);
    }

    console.log('\n✅ Done! 10 CU students created and matched with your account.');
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err);
    process.exit(1);
  }
}

seed();
