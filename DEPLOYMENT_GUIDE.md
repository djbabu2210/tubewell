# 🚀 TubeWell Free Deployment Guide

## Overview
This guide will help you deploy your TubeWell application for **completely free** using:
- **Frontend (Angular)**: Vercel (Free tier)
- **Backend (Spring Boot)**: Railway (Free tier)
- **Database**: H2 (In-memory, included)

## 📋 Prerequisites

### 1. Create Accounts (All Free)
- [Vercel Account](https://vercel.com) - For frontend
- [Railway Account](https://railway.app) - For backend
- [GitHub Account](https://github.com) - For code repository

### 2. Install Required Tools
```bash
# Install Vercel CLI
npm install -g vercel

# Install Railway CLI
npm install -g @railway/cli

# Install Angular CLI (if not already installed)
npm install -g @angular/cli
```

## 🎯 Step-by-Step Deployment

### Phase 1: Prepare Your Code

1. **Push to GitHub** (if not already done):
```bash
cd /Users/tt13nzk/Downloads/TubeWell
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/djbabu2210/tubewell.git
git push -u origin main
```

### Phase 2: Deploy Backend to Railway

1. **Login to Railway**:
```bash
railway login
```

2. **Deploy Backend**:
```bash
cd backend
railway init
railway up
```

3. **Set Environment Variables**:
```bash
railway variables set SPRING_PROFILES_ACTIVE=h2
railway variables set SERVER_PORT=8080
```

4. **Get Your Backend URL**:
   - Copy the URL from Railway dashboard (e.g., `https://your-app.railway.app`)

### Phase 3: Deploy Frontend to Vercel

1. **Update API URL**:
   - Edit `frontend/tubewell-app/src/environments/environment.prod.ts`
   - Replace `your-backend-url.railway.app` with your actual Railway URL

2. **Deploy Frontend**:
```bash
cd frontend/tubewell-app
vercel --prod
```

3. **Follow Vercel Prompts**:
   - Link to existing project: No
   - Project name: tubewell-app
   - Directory: `./` (current directory)
   - Build command: `npm run build`
   - Output directory: `dist/tubewell-app`

## 🔧 Configuration Details

### Backend Configuration (Railway)
- **Build Command**: Automatically detected by Railway
- **Start Command**: `java -jar build/libs/backend-0.0.1-SNAPSHOT.jar`
- **Port**: 8080 (set via environment variable)
- **Database**: H2 (in-memory, perfect for demo)

### Frontend Configuration (Vercel)
- **Framework**: Angular
- **Build Command**: `npm run build`
- **Output Directory**: `dist/tubewell-app`
- **Install Command**: `npm install`

## 🧪 Testing Your Deployment

### Admin Login
- URL: `https://your-app.vercel.app/login`
- Mobile: `9198617623`
- Password: `Ramu@123`

### Customer Login
- URL: `https://your-app.vercel.app/login`
- Mobile: Any 10-digit number from your customer database
- No password required

## 🔍 Troubleshooting

### Common Issues:

1. **CORS Errors**:
   - Check if your frontend URL is allowed in `CorsConfig.java`
   - Railway URL should match exactly

2. **API Connection Issues**:
   - Verify `environment.prod.ts` has correct Railway URL
   - Check Railway logs: `railway logs`

3. **Build Failures**:
   - Ensure all dependencies are in `package.json`
   - Check build logs in Vercel/Railway dashboard

### Debug Commands:
```bash
# Check Railway logs
railway logs

# Check Railway environment variables
railway variables

# Redeploy frontend
cd frontend/tubewell-app
vercel --prod

# Redeploy backend
cd backend
railway up
```

## 💰 Free Tier Limits

### Vercel (Frontend)
- ✅ Unlimited personal projects
- ✅ 100GB bandwidth/month
- ✅ Custom domains
- ✅ Automatic HTTPS

### Railway (Backend)
- ✅ $5 free credit/month
- ✅ 500 hours execution time
- ✅ 1GB RAM
- ✅ Automatic deployments

## 🎉 Your App URLs
After deployment, you'll have:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-app.railway.app`

## 📞 Support
If you encounter issues:
1. Check the troubleshooting section above
2. Review deployment logs in respective dashboards
3. Ensure all configuration files are correct

## 🔄 Updating Your App
For future updates:
```bash
# Update frontend
cd frontend/tubewell-app
# Make your changes
vercel --prod

# Update backend  
cd backend
# Make your changes
railway up
```

## 🎯 Next Steps
1. Share your deployed URL with users
2. Monitor usage in Railway/Vercel dashboards
3. Consider upgrading to paid plans as your user base grows
4. Set up custom domain (optional)

---
**Congratulations! Your TubeWell app is now live and accessible to anyone! 🎊**
