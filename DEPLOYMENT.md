# Vercel Deployment Guide

## Pre-Deployment Checklist

- ✅ Build passes: `npm run build`
- ✅ TypeScript errors: None
- ✅ Next.js config: Remote patterns configured
- ✅ Environment variables: Documented

## Step 1: Push to GitHub

1. Create a new repository on GitHub.com (don't initialize with README)
2. Run these commands in PowerShell:

```powershell
cd G:\Library
git remote add origin https://github.com/YOUR_USERNAME/library-system.git
git branch -M main
git add .
git commit -m "Ready for production deployment"
git push -u origin main
```

## Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure environment variables:

### Required Environment Variables

```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/library
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
BETTER_AUTH_SECRET=your-production-secret-key
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### MongoDB Atlas Setup

1. Create account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Create database user
4. Whitelist IP: `0.0.0.0/0` (allow all connections)
5. Get connection string and update `MONGODB_URI`

## Step 3: Deploy

1. Click "Deploy" in Vercel
2. Wait for build to complete
3. Visit the live URL

## Post-Deployment

1. Update `NEXT_PUBLIC_APP_URL` with actual Vercel URL
2. Redeploy if needed
3. Test all features:
   - Home page loads
   - Register new user
   - Login
   - Browse books
   - Borrow book
   - Update profile

## Troubleshooting

- **Build fails**: Check environment variables are set correctly
- **Images not loading**: Check `next.config.ts` has all required domains
- **Database connection error**: Verify MongoDB Atlas credentials and IP whitelist
- **Auth not working**: Verify `BETTER_AUTH_SECRET` and Google OAuth settings

## Live URL

After deployment, your app will be available at:
`https://your-project-name.vercel.app`
