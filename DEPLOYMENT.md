# Deployment Guide - Portfolio Website

This guide will help you deploy your portfolio website to the internet.

## Prerequisites
- GitHub account
- Vercel account (free tier)
- Railway account (free tier)
- Your MongoDB Atlas cluster (already set up)

---

## Deployment Steps

### Step 1: Push Code to GitHub

```bash
cd "c:\Users\TATHASTU\Desktop\Protfolio Website"
git add .
git commit -m "Add environment variables and deployment configuration"
git push origin main
```

### Step 2: Deploy Backend to Railway

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (recommended)
3. Click "Create a New Project"
4. Select "Deploy from GitHub repo"
5. Connect your GitHub account
6. Select your Protfolio_Website repository
7. Select the `server` directory 
8. Add environment variables:
   - `PORT=5000`
   - `MONGODB_URI=mongodb+srv://prasaddharaskar10_db_user:WjeCaG8XOhWHzVfY@cluster1.aglrhrq.mongodb.net/portfolio?retryWrites=true&w=majority`
   - `EMAIL_USER=prasaddharaskar10@gmail.com`
   - `EMAIL_PASSWORD=your_gmail_app_password`
9. Click "Deploy"
10. **Copy your Railway URL** (e.g., `https://your-app.railway.app`)

### Step 3: Update Frontend with Backend URL

1. Update `.env.production` in your project root:
```
VITE_API_URL=https://your-app.railway.app
```
(Replace with your actual Railway URL)

2. Commit the change:
```bash
git add .env.production
git commit -m "Update API URL for production"
git push origin main
```

### Step 4: Deploy Frontend to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "Add New..."
3. Select "Project"
4. Import your GitHub repository
5. Click "Import"
6. Configuration:
   - Framework: Vite
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: `dist`
7. Click "Deploy"
8. Wait for deployment to complete
9. **Your portfolio is now LIVE!** 🎉

---

## Your Live URLs

After deployment, you'll have:

- **Frontend:** `https://your-portfolio.vercel.app`
- **Backend API:** `https://your-app.railway.app`
- **Database:** MongoDB Atlas (already live)

---

## Troubleshooting

### "Cannot connect to backend"
- Verify Railway URL in `.env.production`
- Check Railway deployment logs
- Ensure MongoDB connection string is correct

### "Application not deploying"
- Check build logs in Vercel
- Verify Node.js version compatibility
- Check for TypeScript errors

### "Email not sending"
- Verify Gmail app password in Railway env vars
- Check email configuration in server

---

## Local vs Production

```
Development (Local):
- Frontend: http://localhost:5175
- Backend: http://localhost:5000

Production (Live):
- Frontend: https://your-portfolio.vercel.app
- Backend: https://your-app.railway.app
```

---

## Next Steps

- Monitor your applications on Vercel and Railway dashboards
- Set up custom domain (optional)
- Add analytics
- Monitor database usage on MongoDB Atlas

For questions, check:
- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Vite Docs](https://vitejs.dev)
