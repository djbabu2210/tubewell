#!/bin/bash

# TubeWell Deployment Script

echo "🚀 Starting TubeWell Deployment Process..."

# Frontend Deployment to Vercel
echo "📱 Deploying Frontend to Vercel..."
cd frontend/tubewell-app

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the application
echo "🔨 Building application..."
npm run build

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
npx vercel --prod

echo "✅ Frontend deployed successfully!"

# Backend Deployment to Railway
echo "🖥️ Deploying Backend to Railway..."
cd ../../backend

# Deploy to Railway
echo "🚂 Deploying to Railway..."
npx @railway/cli up

echo "✅ Backend deployed successfully!"

echo "🎉 TubeWell has been deployed successfully!"
echo "📝 Don't forget to:"
echo "   1. Update the API URL in environment.prod.ts with your Railway backend URL"
echo "   2. Test both admin and customer login functionality"
echo "   3. Verify CORS settings are working properly"
