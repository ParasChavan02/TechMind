# TechMinds AI Assistant

A full-stack MERN application that provides an intelligent AI assistant for technology-related inquiries, programming help, and tech career guidance with admin dashboard for knowledge base management.

##Live Demo :- https://techmind-frontend.onrender.com

## 🚀 Features

- **AI-Powered Assistant**: Uses HuggingFace models and similarity search for intelligent tech responses
- **User Authentication**: JWT-based auth with Google OAuth integration
- **Admin Dashboard**: CRUD operations for tech FAQs and knowledge base management
- **Dark Theme UI**: Modern dark-themed responsive design with Bootstrap
- **Real-time Chat**: Professional chat interface with typing indicators
- **Tech-Focused**: Specialized in programming, AI/ML, web development, cloud computing, and tech careers

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router DOM
- Bootstrap 5 + Tailwind CSS
- Firebase Auth (Google OAuth)
- Axios

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Passport (Google OAuth)
- HuggingFace Transformers
- Natural NLP

### AI/ML
- HuggingFace distilbert-base-uncased-distilled-squad
- Similarity search using cosine similarity
- Natural language processing

## 📁 Project Structure

```
college-ai-chatbot-portal/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React contexts
│   │   └── services/       # API services
│   ├── package.json
│   └── tailwind.config.js
├── server/                 # Node.js backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── controllers/        # Route controllers
│   ├── middlewares/        # Custom middleware
│   ├── ai/                 # AI/ML modules
│   ├── package.json
│   └── server.js
├── README.md
└── .gitignore
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Google Cloud Console project (for OAuth)
- Firebase project (for frontend OAuth)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd college-ai-chatbot-portal
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create `.env` file in server directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/college-chatbot
JWT_SECRET=your-super-secret-jwt-key
CLIENT_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Optional: HuggingFace API Key for higher rate limits
HUGGINGFACE_API_KEY=your-huggingface-api-key
```

### 3. Frontend Setup
```bash
cd ../client
npm install
```

Create `.env` file in client directory:
```env
REACT_APP_API_URL=http://localhost:5000/api

# Firebase Configuration
REACT_APP_FIREBASE_API_KEY=your-firebase-api-key
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
```

### 4. Database Setup
Make sure MongoDB is running locally or update the connection string in `.env`.

### 5. Seed the Database (Optional)
```bash
cd server
node seedDatabase.js
```

### 6. Run the Application

Start the backend server:
```bash
cd server
npm start
# or for development with auto-restart:
npm run dev
```

Start the frontend (in new terminal):
```bash
cd client
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### 7. Default Login Credentials
After running the seeder:
- **Admin**: admin@college.edu / admin123
- **Student**: Register new account or use Google OAuth

## 🔧 Configuration

### Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URIs:
   - `http://localhost:5000/api/auth/google/callback`
6. Copy Client ID and Secret to server `.env`

### Firebase Setup
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication
4. Add Google as sign-in provider
5. Add your domain to authorized domains
6. Copy config to client `.env`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `GET /api/auth/google` - Google OAuth

### Chat
- `POST /api/chat` - Send message to chatbot
- `GET /api/chat/history` - Get chat history

### FAQ Management (Admin)
- `GET /api/faq` - Get all FAQs
- `POST /api/faq` - Create new FAQ
- `PUT /api/faq/:id` - Update FAQ
- `DELETE /api/faq/:id` - Delete FAQ
- `GET /api/faq/unanswered/questions` - Get unanswered questions

## 👥 User Roles

### Student (Default)
- Access to chatbot
- View chat history
- Google OAuth login

### Admin
- All student features
- FAQ management (CRUD)
- View and manage unanswered questions
- Access to admin dashboard

## 🤖 AI Features

### Similarity Search
- Uses cosine similarity to match user questions with FAQ database
- TF-IDF vectorization for better matching
- Confidence threshold of 0.75 for direct FAQ responses

### HuggingFace Integration
- Fallback to HuggingFace Q&A model for unknown questions
- Uses distilbert-base-uncased-distilled-squad model
- Automatic context generation for college-related queries

### NLP Processing
- Question intent classification
- Keyword extraction
- College-related content validation

## 🚀 Deployment

### Backend Deployment (Heroku/Railway)
1. Set environment variables
2. Ensure MongoDB connection string is updated
3. Deploy with `git push heroku main`

### Frontend Deployment (Vercel/Netlify)
1. Update API URL in environment variables
2. Build with `npm run build`
3. Deploy build folder

## 🧪 Sample Data

### Default Admin User
Create an admin user manually in MongoDB:
```javascript
{
  name: "Admin User",
  email: "admin@college.edu",
  password: "hashedPassword", // Use bcrypt
  role: "admin"
}
```

### Sample FAQs
```javascript
[
  {
    question: "What are the admission requirements?",
    answer: "Admission requirements include 12th grade completion with minimum 75% marks, entrance exam scores, and document verification.",
    category: "Admission"
  },
  {
    question: "What courses are offered?",
    answer: "We offer various undergraduate and postgraduate programs in Engineering, Arts, Science, and Management.",
    category: "Academic"
  }
]
```

## 🐛 Troubleshooting

### Common Issues
1. **MongoDB Connection Error**: Ensure MongoDB is running and connection string is correct
2. **Google OAuth Error**: Check client ID/secret and redirect URIs
3. **API Errors**: Verify environment variables and API endpoints
4. **Build Errors**: Clear node_modules and reinstall dependencies

### Development Tips
- Use MongoDB Compass for database visualization
- Check browser console for frontend errors
- Use Postman for API testing
- Enable debug mode for detailed error logs

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support, email support@college.edu or create an issue in the repository.

---

Built with ❤️ for college communities
