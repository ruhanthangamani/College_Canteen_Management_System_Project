# 🚀 Deployment Guide: GitHub + Vercel

## Step 1: Prepare Your Project

### 1.1 Create a `.gitignore` file (if not exists)
Your project should already have this, but verify it includes:
```
node_modules/
.next/
.env.local
*.log
.DS_Store
```

### 1.2 Build Test (Optional but Recommended)
```bash
npm run build
```
This ensures your project builds successfully before deployment.

---

## Step 2: Upload to GitHub

### 2.1 Initialize Git Repository
Open your terminal in the project folder and run:
```bash
git init
git add .
git commit -m "Initial commit - Civic Warriors Canteen App"
```

### 2.2 Create GitHub Repository
1. Go to **https://github.com**
2. Click the **"+"** icon (top-right) → **"New repository"**
3. Fill in:
   - **Repository name**: `civic-warriors-canteen` (or your choice)
   - **Description**: "College Canteen Ordering System with Real-time OTP & UPI Payments"
   - **Visibility**: Choose **Public** or **Private**
   - **DO NOT** initialize with README, .gitignore, or license (we already have our code)
4. Click **"Create repository"**

### 2.3 Link and Push to GitHub
GitHub will show you commands. Run these in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/civic-warriors-canteen.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your actual GitHub username.

---

## Step 3: Deploy to Vercel

### 3.1 Sign Up / Log In to Vercel
1. Go to **https://vercel.com**
2. Click **"Sign Up"** or **"Log In"**
3. Choose **"Continue with GitHub"** (easiest option)
4. Authorize Vercel to access your GitHub account

### 3.2 Import Your Project
1. On the Vercel Dashboard, click **"Add New..."** → **"Project"**
2. Find your repository **`civic-warriors-canteen`** in the list
3. Click **"Import"**

### 3.3 Configure Project Settings
Vercel will auto-detect it's a Next.js project. You should see:
- **Framework Preset**: Next.js ✅
- **Root Directory**: `./` ✅
- **Build Command**: `npm run build` ✅
- **Output Directory**: `.next` ✅

**Leave these as default.**

### 3.4 Add Environment Variables (Important!)
Scroll down to **"Environment Variables"** section and add:

| Name | Value |
|------|-------|
| `EMAIL_USER` | Your Gmail (e.g., `your_email@gmail.com`) |
| `EMAIL_PASS` | Your Gmail App Password |
| `RAZORPAY_KEY_ID` | Your Razorpay Test Key ID |
| `RAZORPAY_KEY_SECRET` | Your Razorpay Test Secret |

**Note**: Leave these blank if you want to continue using mock mode in production.

### 3.5 Deploy!
1. Click **"Deploy"**
2. Wait 2-3 minutes for the build to complete
3. Once done, you'll see: **"🎉 Congratulations!"**
4. Click **"Visit"** to see your live site!

---

## Step 4: Get Your Live URL

Your app will be live at:
```
https://civic-warriors-canteen.vercel.app
```
or
```
https://your-project-name-abc123.vercel.app
```

You can also add a **custom domain** in Vercel settings!

---

## Step 5: Future Updates

Whenever you make changes to your code:

### Local Changes → GitHub → Vercel (Auto-Deploy)
```bash
git add .
git commit -m "Updated feature X"
git push origin main
```

**Vercel will automatically redeploy** your site whenever you push to GitHub! 🚀

---

## 🔧 Important Notes

### Database Persistence Issue
⚠️ **The current `server-db.json` won't persist on Vercel** (serverless environment).

**Solutions:**
1. **Quick Fix (for demo)**: Accept that data resets on each deployment
2. **Production Fix**: Integrate a real database like:
   - **Vercel Postgres** (built-in)
   - **MongoDB Atlas** (free tier)
   - **Supabase** (free tier)

### Email & Payment Configuration
- If you added real environment variables, the OTP & Razorpay will work in production
- If not, the app will continue using **mock/demo mode**

---

## 🆘 Troubleshooting

### Build Fails on Vercel?
**Check the build logs** in Vercel dashboard. Common issues:
- TypeScript errors → Fix them locally first
- Missing dependencies → Run `npm install` locally
- Environment variables → Make sure they're added in Vercel settings

### Can't Push to GitHub?
```bash
# Check if remote is set correctly
git remote -v

# If wrong, remove and re-add
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/civic-warriors-canteen.git
```

---

## ✅ Final Checklist

- [ ] Code is committed to Git
- [ ] Pushed to GitHub repository
- [ ] Imported to Vercel
- [ ] Environment variables added (optional)
- [ ] Deployed successfully
- [ ] Tested live URL
- [ ] Shared with your team! 🛡️

---

**Created by Ruhan T - Team Civic Warriors**
