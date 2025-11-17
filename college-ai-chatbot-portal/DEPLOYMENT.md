# TechMinds AI Assistant - Deployment Guide for Render

## Prerequisites
- GitHub repository with your code
- Render account (https://render.com)
- MongoDB Atlas account

## Environment Variables Setup

### Backend Environment Variables (Add in Render Dashboard)
```
NODE_ENV=production
PORT=10000
MONGODB_URI=mongodb+srv://paraskhanna2883:Paras2883@cluster0.xjo9tur.mongodb.net/techminds-ai?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=your-super-secret-jwt-key-for-production-change-this-to-something-secure
GEMINI_API_KEY=AIzaSyDRop5YBu5wwYlgifsG6cTaLB8UxJ7bmqM
FRONTEND_URL=https://your-frontend-app-name.onrender.com
```

### Frontend Environment Variables (Add in Render Dashboard)
```
REACT_APP_API_URL=https://your-backend-app-name.onrender.com/api
GENERATE_SOURCEMAP=false
NODE_VERSION=18
```

## Deployment Steps

### 1. Deploy Backend First

1. Go to Render Dashboard
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `techminds-backend` (or your preferred name)
   - **Root Directory**: `server`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Node Version**: 18

5. Add Environment Variables (from above list)
6. Deploy

### 2. Deploy Frontend After Backend

1. Go to Render Dashboard  
2. Click "New +" → "Static Site"
3. Connect your GitHub repository
4. Configure:
   - **Name**: `techminds-frontend` (or your preferred name)
   - **Root Directory**: `client`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`

5. Add Environment Variables:
   - Replace `your-backend-app-name` with actual backend service name
   - `REACT_APP_API_URL=https://techminds-backend.onrender.com/api`

6. Deploy

### 3. Update CORS Settings

After both deployments:
1. Note your frontend URL (e.g., https://techminds-frontend.onrender.com)
2. Update backend environment variable:
   - `FRONTEND_URL=https://techminds-frontend.onrender.com`
3. Redeploy backend service

## Important URLs

After deployment:
- **Frontend**: https://your-frontend-name.onrender.com
- **Backend**: https://your-backend-name.onrender.com
- **Admin Panel**: https://your-frontend-name.onrender.com/admin

## Test User Accounts

Default accounts (create these after deployment):
- **Admin**: Create via signup, then manually set role to 'admin' in database
- **Regular User**: Any signup creates regular user

## Admin Panel Access

The admin panel is accessible at `/admin` route:
- URL: `https://your-frontend-name.onrender.com/admin`
- Requires login with admin privileges
- Features: FAQ management, chat analytics, user management

## Database Seeding

After deployment, seed the database:
1. Access your backend service terminal in Render
2. Run: `npm run seed`
3. This will populate initial FAQs

## Monitoring

- Check Render logs for any deployment issues
- Monitor MongoDB Atlas for database connections
- Test all endpoints after deployment

## Security Notes

1. Change JWT_SECRET to a secure random string
2. Consider using Render's environment variable encryption
3. Monitor API rate limits
4. Regular security updates for dependencies

## Troubleshooting

- **CORS errors**: Check FRONTEND_URL in backend env vars
- **API not connecting**: Verify REACT_APP_API_URL in frontend
- **Database connection**: Check MongoDB Atlas whitelist (0.0.0.0/0 for Render)
- **Build failures**: Check Node version compatibility