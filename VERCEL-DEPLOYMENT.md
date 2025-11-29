# 🚀 Quick Vercel Deployment Guide

## Step 1: Push to GitHub
```bash
# Create a new repository on GitHub named "banking-system-poc"
# Then run these commands:

git remote add origin https://github.com/YOUR_USERNAME/banking-system-poc.git
git branch -M main  
git push -u origin main
```

## Step 2: Deploy to Vercel

### Option A: Vercel Dashboard (Recommended)
1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "New Project"
4. Import your `banking-system-poc` repository
5. Vercel will auto-detect the configuration from `vercel.json`
6. Click "Deploy"

### Option B: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

## 🎯 What Gets Deployed

- **Frontend Only**: React banking interface in demo mode
- **Simulated Backend**: No real backend needed - all data is simulated
- **Features**: Login, transactions, balance inquiry, admin dashboard
- **Test Credentials**: 
  - Card: 4123456789012345, PIN: 1234
  - Card: 4987654321098765, PIN: 5678
  - Admin: admin/admin123

## 🔗 After Deployment

Your app will be available at: `https://your-project-name.vercel.app`

The banking system will work in demo mode with:
- ✅ Customer login and dashboard
- ✅ Simulated transaction processing
- ✅ Balance inquiries
- ✅ Transaction history
- ✅ Admin dashboard
- ✅ Responsive Material-UI interface

Perfect for demonstrations and portfolio showcases!