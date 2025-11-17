const mongoose = require('mongoose');
const FAQ = require('../models/FAQ');
const User = require('../models/User');
require('dotenv').config();

// Sample FAQ data
const sampleFAQs = [
  {
    question: "What are the admission requirements for undergraduate programs?",
    answer: "Admission requirements include completion of 12th grade with minimum 75% marks, entrance exam scores (JEE/SAT), and document verification. Additional requirements may vary by program.",
    category: "Admission"
  },
  {
    question: "What courses are offered in Computer Science?",
    answer: "We offer B.Tech in Computer Science, M.Tech in AI/ML, and various specializations including Data Science, Cybersecurity, and Software Engineering.",
    category: "Academic"
  },
  {
    question: "What is the fee structure for engineering programs?",
    answer: "Annual tuition fee for engineering programs is $15,000. Additional costs include hostel ($3,000), mess ($2,000), and other fees ($1,000).",
    category: "Financial"
  },
  {
    question: "What facilities are available on campus?",
    answer: "Campus facilities include modern libraries, computer labs, sports complex, hostels, cafeteria, medical center, and 24/7 WiFi connectivity.",
    category: "Facilities"
  },
  {
    question: "What is the placement record?",
    answer: "Our placement rate is 95% with average package of $60,000. Top recruiters include Google, Microsoft, Amazon, and other Fortune 500 companies.",
    category: "Placement"
  },
  {
    question: "How do I apply for scholarships?",
    answer: "Scholarships are available based on merit and need. Apply through the student portal with required documents including academic transcripts and income certificates.",
    category: "Financial"
  },
  {
    question: "What is the duration of undergraduate programs?",
    answer: "Undergraduate programs (B.Tech/B.Sc) are 4 years duration. Some integrated programs like B.Tech + M.Tech are 5 years.",
    category: "Academic"
  },
  {
    question: "Are hostel facilities available for students?",
    answer: "Yes, we have separate hostels for boys and girls with AC rooms, mess facilities, laundry, and 24/7 security. Hostel admission is based on merit and distance from college.",
    category: "Facilities"
  }
];

// Sample admin user
const adminUser = {
  name: "Admin User",
  email: "admin@college.edu",
  password: "admin123",
  role: "admin"
};

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await FAQ.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Insert sample FAQs
    await FAQ.insertMany(sampleFAQs);
    console.log('Sample FAQs inserted');

    // Create admin user
    const admin = new User(adminUser);
    await admin.save();
    console.log('Admin user created');

    console.log('Database seeded successfully!');
    console.log('Admin credentials: admin@college.edu / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Run the seeder
seedDatabase();