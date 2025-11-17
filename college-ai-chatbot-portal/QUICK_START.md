# 🚀 Quick Start Guide

## Prerequisites
- Node.js (v16+)
- MongoDB (local or cloud)

## Installation & Setup

### 1. Install Dependencies
```bash
# Backend
cd server
npm install

# Frontend  
cd ../client
npm install
```

### 2. Environment Setup
Copy `.env.example` to `.env` in both server and client directories and configure:

**Server (.env):**
```env
PORT=5000
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-secret
CLIENT_URL=http://localhost:3000
```

**Client (.env):**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Database Setup (Optional)
```bash
cd server
npm run seed
```

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Frontend:**
```bash  
cd client
npm start
```

### 5. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

### 6. Login Credentials
- **Admin**: admin@college.edu / admin123
- **Student**: Register new account

## Features to Test

1. **Student Features:**
   - Register/Login
   - Chat with AI bot
   - Ask college-related questions

2. **Admin Features:**
   - Login as admin
   - Manage FAQs (Add/Edit/Delete)
   - View unanswered questions

## Sample Questions to Try
- "What are the admission requirements?"
- "Tell me about computer science courses"
- "What facilities are available on campus?"
- "How much are the fees?"
- "What is the placement record?"

## Troubleshooting

### Common Issues:
1. **MongoDB Connection Error**: Check your MongoDB connection string
2. **Port Already in Use**: Make sure ports 3000 and 5000 are available
3. **Module Not Found**: Run `npm install` in both directories

### Getting Help:
- Check the console for error messages
- Ensure all environment variables are set
- Verify MongoDB is running

---
Happy Coding! 🎓